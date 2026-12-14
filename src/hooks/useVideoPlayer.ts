import { useCallback, useEffect, useRef, useState } from 'react';
import {
  LECTURE_SCENES,
  TIMELINE_BEATS,
  TOTAL_ESTIMATED_SECONDS,
  VOICE_OPTIONS,
  type VoiceOption,
} from '../data/lectureData';

export type AudioMode = 'indian-neural' | 'gemini-tts' | 'silent';

export function useVideoPlayer() {
  const [currentBeatIndex, setCurrentBeatIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beatElapsedSec, setBeatElapsedSec] = useState(0);
  const [beatDurationSec, setBeatDurationSec] = useState(
    TIMELINE_BEATS[0].estimatedDurationSec,
  );
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [voiceId, setVoiceId] = useState<VoiceOption['id']>('ananya');
  const [audioMode, setAudioMode] = useState<AudioMode>('indian-neural');
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [voiceLevel, setVoiceLevel] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceConnectedRef = useRef(false);

  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const inFlightRef = useRef<Map<string, Promise<string>>>(new Map());
  const playSessionRef = useRef(0);

  const currentBeat = TIMELINE_BEATS[currentBeatIndex];
  const currentScene = LECTURE_SCENES[currentBeat.sceneIndex];

  // Clean up object URLs on unmount
  useEffect(() => {
    const cache = blobCacheRef.current;
    return () => {
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, []);

  const unlockAudioContext = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
    } catch {
      // Ignore if AudioContext cannot be created
    }
  }, []);

  const fetchBeatAudioUrl = useCallback(
    async (
      beatIndex: number,
      voice: VoiceOption['id'],
      mode: AudioMode,
    ): Promise<string> => {
      const beat = TIMELINE_BEATS[beatIndex];
      if (!beat) throw new Error('Invalid beat index');
      const key = `${mode}:${beat.id}:${voice}`;

      const cached = blobCacheRef.current.get(key);
      if (cached) return cached;

      const existing = inFlightRef.current.get(key);
      if (existing) return existing;

      const promise = (async () => {
        if (mode === 'indian-neural') {
          const textForVoice =
            voice === 'neerja' ? beat.voiceText : beat.speechScript;
          const res = await fetch('/api/neural-tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              beatId: beat.id,
              text: textForVoice,
              voiceId: voice,
              style: beat.voiceStyle,
            }),
          });

          if (!res.ok) {
            let errMsg = `Indian voice synthesis failed (${res.status})`;
            try {
              const json = (await res.json()) as { error?: string };
              if (json.error) errMsg = json.error;
            } catch {
              // ignore
            }
            throw new Error(errMsg);
          }

          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          blobCacheRef.current.set(key, url);
          return url;
        }

        const voiceOpt =
          VOICE_OPTIONS.find((v) => v.id === voice) || VOICE_OPTIONS[0];
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            beatId: beat.id,
            text: beat.voiceText,
            voiceName: voiceOpt.geminiVoice,
            style: beat.voiceStyle,
          }),
        });

        if (!res.ok) {
          let errMsg = `Gemini voice synthesis failed (${res.status})`;
          try {
            const json = (await res.json()) as { error?: string };
            if (json.error) errMsg = json.error;
          } catch {
            // ignore
          }
          throw new Error(errMsg);
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        blobCacheRef.current.set(key, url);
        return url;
      })().finally(() => {
        inFlightRef.current.delete(key);
      });

      inFlightRef.current.set(key, promise);
      return promise;
    },
    [],
  );

  // Warm up Beat 0 immediately on mount in indian-neural mode so Play is instant
  useEffect(() => {
    if (audioMode === 'indian-neural') {
      fetchBeatAudioUrl(0, voiceId, 'indian-neural').catch(() => {});
    }
  }, [audioMode, voiceId, fetchBeatAudioUrl]);

  const prefetchAhead = useCallback(
    (fromIndex: number, voice: VoiceOption['id'], mode: AudioMode) => {
      if (mode === 'silent') return;
      [fromIndex + 1, fromIndex + 2].forEach((idx) => {
        if (idx < TIMELINE_BEATS.length) {
          fetchBeatAudioUrl(idx, voice, mode).catch(() => {});
        }
      });
    },
    [fetchBeatAudioUrl],
  );

  const ensureAudioElement = useCallback(() => {
    if (!audioRef.current) {
      const el = new Audio();
      el.crossOrigin = 'anonymous';
      audioRef.current = el;
    }
    return audioRef.current;
  }, []);

  const connectAnalyserIfRunning = useCallback((el: HTMLAudioElement) => {
    if (sourceConnectedRef.current) return;
    if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') {
      return;
    }
    try {
      const analyser = audioCtxRef.current.createAnalyser();
      analyser.fftSize = 64;
      const src = audioCtxRef.current.createMediaElementSource(el);
      src.connect(analyser);
      analyser.connect(audioCtxRef.current.destination);
      analyserRef.current = analyser;
      sourceConnectedRef.current = true;
    } catch {
      // Safe fallback
    }
  }, []);

  // Voice modulation level meter loop
  useEffect(() => {
    if (!isPlaying) {
      setVoiceLevel(0);
      return;
    }

    let rafId = 0;
    const dataArray = new Uint8Array(32);

    const tick = () => {
      if (audioMode !== 'silent' && analyserRef.current && !isAudioLoading) {
        analyserRef.current.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < 16; i++) sum += dataArray[i];
        const avg = sum / (16 * 255);
        setVoiceLevel(Math.min(1, avg * 2.1));
      } else if (audioMode !== 'silent' && !isAudioLoading) {
        const t = performance.now() / 150;
        setVoiceLevel(0.35 + Math.abs(Math.sin(t)) * 0.45);
      } else {
        setVoiceLevel(0);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, audioMode, isAudioLoading]);

  // Main Playback Effect
  useEffect(() => {
    const session = ++playSessionRef.current;
    const audio = ensureAudioElement();

    if (!isPlaying) {
      audio.pause();
      setIsAudioLoading(false);
      return;
    }

    if (audioMode === 'silent') {
      audio.pause();
      setIsAudioLoading(false);
      const targetDur = currentBeat.estimatedDurationSec;
      setBeatDurationSec(targetDur);

      const interval = setInterval(() => {
        setBeatElapsedSec((prev) => {
          const next = prev + 0.1 * playbackRate;
          if (next >= targetDur) {
            if (currentBeatIndex < TIMELINE_BEATS.length - 1) {
              setCurrentBeatIndex((idx) => idx + 1);
              return 0;
            }
            setIsPlaying(false);
            return targetDur;
          }
          return next;
        });
      }, 100);

      return () => clearInterval(interval);
    }

    let cancelled = false;
    setAudioError(null);
    setIsAudioLoading(true);

    const startAudio = async () => {
      try {
        const url = await fetchBeatAudioUrl(
          currentBeatIndex,
          voiceId,
          audioMode,
        );
        if (cancelled || playSessionRef.current !== session) return;

        connectAnalyserIfRunning(audio);
        audio.src = url;
        audio.playbackRate = playbackRate;
        audio.currentTime = 0;

        audio.onloadedmetadata = () => {
          if (!cancelled && Number.isFinite(audio.duration) && audio.duration > 0) {
            setBeatDurationSec(audio.duration);
          }
        };

        audio.ontimeupdate = () => {
          if (!cancelled) {
            setBeatElapsedSec(audio.currentTime);
          }
        };

        audio.onended = () => {
          if (cancelled || playSessionRef.current !== session) return;
          if (currentBeatIndex < TIMELINE_BEATS.length - 1) {
            setBeatElapsedSec(0);
            setCurrentBeatIndex((idx) => idx + 1);
          } else {
            setIsPlaying(false);
          }
        };

        await audio.play();
        if (!cancelled) {
          setIsAudioLoading(false);
          prefetchAhead(currentBeatIndex, voiceId, audioMode);
        }
      } catch (err) {
        if (cancelled || playSessionRef.current !== session) return;
        setIsAudioLoading(false);
        setIsPlaying(false);
        setAudioError(
          err instanceof Error
            ? err.message
            : 'Unable to play lecture voiceover.',
        );
      }
    };

    startAudio();

    return () => {
      cancelled = true;
      audio.pause();
      audio.onended = null;
      audio.ontimeupdate = null;
      audio.onloadedmetadata = null;
    };
  }, [
    isPlaying,
    currentBeatIndex,
    voiceId,
    audioMode,
    currentBeat.estimatedDurationSec,
    ensureAudioElement,
    fetchBeatAudioUrl,
    connectAnalyserIfRunning,
    prefetchAhead,
    playbackRate,
  ]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const jumpToBeat = useCallback(
    (beatIdx: number, autoPlay?: boolean) => {
      unlockAudioContext();
      const clamped = Math.max(0, Math.min(TIMELINE_BEATS.length - 1, beatIdx));
      setCurrentBeatIndex(clamped);
      setBeatElapsedSec(0);
      setBeatDurationSec(TIMELINE_BEATS[clamped].estimatedDurationSec);
      if (typeof autoPlay === 'boolean') {
        setIsPlaying(autoPlay);
      }
    },
    [unlockAudioContext],
  );

  const jumpToScene = useCallback(
    (sceneIndex: number, autoPlay = true) => {
      unlockAudioContext();
      const target = TIMELINE_BEATS.findIndex((b) => b.sceneIndex === sceneIndex);
      if (target !== -1) {
        jumpToBeat(target, autoPlay);
      }
    },
    [jumpToBeat, unlockAudioContext],
  );

  const togglePlay = useCallback(() => {
    unlockAudioContext();
    setAudioError(null);
    setIsPlaying((p) => !p);
  }, [unlockAudioContext]);

  const switchToIndianNeuralAndPlay = useCallback(() => {
    unlockAudioContext();
    setAudioError(null);
    setAudioMode('indian-neural');
    setIsPlaying(true);
  }, [unlockAudioContext]);

  const stepNextBeat = useCallback(() => {
    if (currentBeatIndex < TIMELINE_BEATS.length - 1) {
      jumpToBeat(currentBeatIndex + 1);
    }
  }, [currentBeatIndex, jumpToBeat]);

  const stepPrevBeat = useCallback(() => {
    if (currentBeatIndex > 0) {
      jumpToBeat(currentBeatIndex - 1);
    }
  }, [currentBeatIndex, jumpToBeat]);

  const seekByGlobalSecond = useCallback(
    (sec: number) => {
      const target = TIMELINE_BEATS.find(
        (b) => sec >= b.startSec && sec < b.endSec,
      );
      if (target) {
        jumpToBeat(target.globalIndex);
      } else if (sec >= TOTAL_ESTIMATED_SECONDS) {
        jumpToBeat(TIMELINE_BEATS.length - 1);
      }
    },
    [jumpToBeat],
  );

  const globalElapsedSec =
    currentBeat.startSec +
    Math.min(
      currentBeat.estimatedDurationSec,
      (beatElapsedSec / Math.max(beatDurationSec, 0.1)) *
        currentBeat.estimatedDurationSec,
    );

  return {
    currentBeatIndex,
    currentBeat,
    currentScene,
    isPlaying,
    beatElapsedSec,
    beatDurationSec,
    globalElapsedSec,
    totalEstimatedSeconds: TOTAL_ESTIMATED_SECONDS,
    playbackRate,
    setPlaybackRate,
    voiceId,
    setVoiceId,
    audioMode,
    setAudioMode,
    isAudioLoading,
    audioError,
    setAudioError,
    voiceLevel,
    togglePlay,
    switchToIndianNeuralAndPlay,
    jumpToBeat,
    jumpToScene,
    stepNextBeat,
    stepPrevBeat,
    seekByGlobalSecond,
  };
}
