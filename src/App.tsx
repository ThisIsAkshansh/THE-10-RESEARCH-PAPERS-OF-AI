import React, { useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Subtitles,
  Maximize2,
  Minimize2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import {
  LECTURE_SCENES,
  TIMELINE_BEATS,
  VOICE_OPTIONS,
  type VoiceOption,
} from './data/lectureData';
import { useVideoPlayer, type AudioMode } from './hooks/useVideoPlayer';
import { SceneStage } from './components/SceneStage';

function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const {
    currentBeatIndex,
    currentBeat,
    currentScene,
    isPlaying,
    globalElapsedSec,
    totalEstimatedSeconds,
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
  } = useVideoPlayer();

  const [showCaptions, setShowCaptions] = useState(true);
  const [rightTab, setRightTab] = useState<'chapters' | 'script'>('chapters');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageContainerRef.current) {
        await stageContainerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Ignore fullscreen denial in restricted iframes
    }
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekByGlobalSecond(ratio * totalEstimatedSeconds);
  };

  const progressPct = Math.min(
    100,
    (globalElapsedSec / Math.max(1, totalEstimatedSeconds)) * 100,
  );

  // Scene-local beats for visual cue step buttons
  const sceneBeats = TIMELINE_BEATS.filter(
    (b) => b.sceneIndex === currentBeat.sceneIndex,
  );

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      {/* Top Bar Contract: 3 zones, gap-8, 1-line brand, 4 nav links, 1 primary CTA */}
      <header className="flex items-center justify-between gap-8 px-6 py-3.5 border-b border-slate-800/90 bg-[#0B1120]/95 sticky top-0 z-30">
        <a
          href="#stage"
          className="text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Ten Papers That Made AI
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <button
            onClick={() => jumpToScene(0)}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ELIZA &amp; Turing
          </button>
          <button
            onClick={() => jumpToScene(4)}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Perceptron &amp; XOR
          </button>
          <button
            onClick={() => jumpToScene(7)}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Backprop &amp; AlexNet
          </button>
          <button
            onClick={() => jumpToScene(10)}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Transformers &amp; GPT-3
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            onClick={togglePlay}
            className="px-4 py-2 text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                Pause Lecture
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                Play Lecture
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Two-Zone Cinema Studio Layout */}
      <main
        id="stage"
        className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left Zone (8/12 = ~67%): Video Stage + Timeline + Controls */}
        <section className="lg:col-span-8 flex flex-col gap-3">
          {audioError && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-rose-950/50 border border-rose-500/40 rounded-xl px-4 py-3 text-xs text-rose-200">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="leading-snug">{audioError}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={switchToIndianNeuralAndPlay}
                  className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold whitespace-nowrap cursor-pointer"
                >
                  Use Indian Neural Voice (Ananya)
                </button>
                <button
                  onClick={() => {
                    setAudioMode('silent');
                    setAudioError(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium whitespace-nowrap cursor-pointer"
                >
                  Visual Only
                </button>
              </div>
            </div>
          )}

          {/* 16:9 Interactive Conceptual Video Frame */}
          <div
            ref={stageContainerRef}
            className="relative w-full aspect-video bg-[#0F172A] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.08) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          >
            {/* Stage Top Header: Clean unboxed metadata + voice modulation meter */}
            <div className="flex items-center justify-between gap-4 px-5 pt-4 pb-2 border-b border-slate-800/60 bg-slate-950/40 z-10">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono truncate">
                  <span style={{ color: currentScene.accentColor }} className="font-semibold">
                    Ch {currentScene.chapterNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentScene.paperLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentScene.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentScene.pdfPages}</span>
                </div>
                <h1 className="text-base sm:text-xl font-bold text-white truncate mt-0.5">
                  {currentScene.title}
                </h1>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {/* Live Voice Modulation Waveform */}
                {audioMode !== 'silent' && (
                  <div
                    className="hidden sm:flex items-end gap-0.5 h-5 px-2"
                    title="Voice modulation spectrum"
                  >
                    {[0.45, 0.85, 0.6, 1, 0.75, 0.5, 0.9, 0.65].map((mult, idx) => {
                      const h = isPlaying && !isAudioLoading
                        ? Math.max(20, Math.min(100, voiceLevel * mult * 120))
                        : 20;
                      return (
                        <div
                          key={idx}
                          className="w-1 rounded-full bg-sky-400 transition-all duration-75"
                          style={{ height: `${h}%`, opacity: isPlaying ? 0.9 : 0.3 }}
                        />
                      );
                    })}
                  </div>
                )}

                {isAudioLoading && (
                  <div className="flex items-center gap-1.5 text-xs font-mono text-sky-300">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Synthesizing voice...</span>
                  </div>
                )}

                <button
                  onClick={handleToggleFullscreen}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
                  aria-label="Toggle fullscreen"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Central Animated Canvas */}
            <div className="flex-1 min-h-0 relative overflow-hidden">
              <SceneStage
                sceneId={currentScene.id}
                visualCue={currentBeat.visualCue}
                isPlaying={isPlaying}
              />
            </div>

            {/* Bottom Subtitles + Scene Concept Takeaway */}
            <div className="px-5 pb-3.5 pt-1 z-10 flex flex-col items-center gap-2">
              {showCaptions && (
                <div className="max-w-3xl bg-slate-950/88 border border-slate-800/90 rounded-xl px-4 py-2 text-center shadow-lg">
                  <p className="text-xs sm:text-sm text-slate-100 leading-snug">
                    {currentBeat.caption}
                  </p>
                </div>
              )}

              {/* Beat Switcher Dots within current chapter */}
              <div className="flex items-center gap-2">
                {sceneBeats.map((b, idx) => (
                  <button
                    key={b.id}
                    onClick={() => jumpToBeat(b.globalIndex)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      b.globalIndex === currentBeatIndex
                        ? 'w-7 bg-sky-400'
                        : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                    }`}
                    title={b.keyFormulaOrTerm || `Part ${idx + 1}`}
                    aria-label={`Jump to beat ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Video Transport & Scrubber Bar */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
            {/* Chapter-Segmented Progress Bar */}
            <div className="space-y-1.5">
              <div
                onClick={handleTimelineClick}
                className="relative h-2.5 bg-slate-800 rounded-full cursor-pointer overflow-hidden group"
                role="slider"
                aria-label="Video timeline"
                aria-valuemin={0}
                aria-valuemax={totalEstimatedSeconds}
                aria-valuenow={Math.round(globalElapsedSec)}
              >
                {/* Chapter tick dividers */}
                {LECTURE_SCENES.map((scene, idx) => {
                  if (idx === 0) return null;
                  const firstBeat = TIMELINE_BEATS.find((b) => b.sceneIndex === idx);
                  if (!firstBeat) return null;
                  const leftPct = (firstBeat.startSec / totalEstimatedSeconds) * 100;
                  return (
                    <div
                      key={scene.id}
                      className="absolute top-0 bottom-0 w-px bg-slate-950 z-10"
                      style={{ left: `${leftPct}%` }}
                    />
                  );
                })}
                <div
                  className="h-full bg-sky-400 transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-slate-400 tabular-nums">
                <span>
                  {formatTime(globalElapsedSec)} / {formatTime(totalEstimatedSeconds)}
                </span>
                <span className="truncate max-w-[65%] text-slate-300">
                  {currentBeat.keyFormulaOrTerm}
                </span>
              </div>
            </div>

            {/* Playback Controls Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={stepPrevBeat}
                  disabled={currentBeatIndex === 0}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 cursor-pointer"
                  aria-label="Previous concept beat"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  onClick={togglePlay}
                  className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Play Hinglish Audio
                    </>
                  )}
                </button>

                <button
                  onClick={stepNextBeat}
                  disabled={currentBeatIndex === TIMELINE_BEATS.length - 1}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 cursor-pointer"
                  aria-label="Next concept beat"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Voice Persona Selector */}
                <select
                  value={voiceId}
                  onChange={(e) => setVoiceId(e.target.value as VoiceOption['id'])}
                  className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2.5 py-1.5 cursor-pointer"
                  aria-label="Narrator voice"
                >
                  {VOICE_OPTIONS.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </select>

                {/* Playback Pace Selector */}
                <select
                  value={playbackRate}
                  onChange={(e) => setPlaybackRate(Number(e.target.value))}
                  className="bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono rounded-lg px-2.5 py-1.5 cursor-pointer tabular-nums"
                  aria-label="Playback speed"
                >
                  <option value={0.85}>0.85x</option>
                  <option value={1}>1.0x</option>
                  <option value={1.15}>1.15x</option>
                  <option value={1.25}>1.25x</option>
                </select>

                {/* Audio Mode Selector */}
                <div className="flex items-center gap-1.5 bg-slate-800 border border-slate-700 rounded-lg px-2 py-1">
                  {audioMode === 'silent' ? (
                    <VolumeX className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  )}
                  <select
                    value={audioMode}
                    onChange={(e) => {
                      setAudioError(null);
                      setAudioMode(e.target.value as AudioMode);
                    }}
                    className="bg-transparent text-slate-200 text-xs font-medium cursor-pointer focus:outline-none"
                    aria-label="Audio voice mode"
                  >
                    <option value="indian-neural" className="bg-slate-900">
                      Indian Neural Voice
                    </option>
                    <option value="gemini-tts" className="bg-slate-900">
                      Gemini Studio Voice
                    </option>
                    <option value="silent" className="bg-slate-900">
                      Visual Only (Muted)
                    </option>
                  </select>
                </div>

                {/* Subtitles Toggle */}
                <button
                  onClick={() => setShowCaptions((c) => !c)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border cursor-pointer whitespace-nowrap ${
                    showCaptions
                      ? 'bg-slate-800 border-sky-500/50 text-sky-300'
                      : 'bg-slate-800/60 border-slate-700 text-slate-400'
                  }`}
                >
                  <Subtitles className="w-3.5 h-3.5" />
                  CC
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Right Zone (4/12 = ~33%): Chapters & Hinglish Script Deck */}
        <aside className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex flex-col lg:h-[calc(100vh-7rem)] overflow-hidden">
          <div className="p-3 border-b border-slate-800 flex items-center gap-1 bg-slate-950/50">
            <button
              onClick={() => setRightTab('chapters')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                rightTab === 'chapters'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All 12 Chapters
            </button>
            <button
              onClick={() => setRightTab('script')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                rightTab === 'script'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Hinglish Notes &amp; Script
            </button>
          </div>

          {rightTab === 'chapters' ? (
            <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-slate-800/70">
              {LECTURE_SCENES.map((scene, idx) => {
                const isActive = idx === currentBeat.sceneIndex;
                const firstBeat = TIMELINE_BEATS.find((b) => b.sceneIndex === idx);
                const sceneSec = scene.beats.reduce(
                  (acc, b) => acc + b.estimatedDurationSec,
                  0,
                );
                return (
                  <button
                    key={scene.id}
                    onClick={() => jumpToScene(idx)}
                    className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                      isActive ? 'bg-slate-800/80' : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                        <span
                          className="font-semibold"
                          style={{ color: scene.accentColor }}
                        >
                          {scene.chapterNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{scene.paperLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{scene.year}</span>
                      </div>
                      <div
                        className={`text-sm font-semibold leading-snug ${
                          isActive ? 'text-white' : 'text-slate-200'
                        }`}
                      >
                        {scene.title}
                      </div>
                      <div className="text-xs text-slate-400 line-clamp-1">
                        {scene.hinglishSubtitle}
                      </div>
                    </div>
                    <div className="text-right shrink-0 font-mono text-[11px] text-slate-400 tabular-nums pt-0.5">
                      <div>{firstBeat ? formatTime(firstBeat.startSec) : '00:00'}</div>
                      <div className="text-slate-500">{sceneSec}s</div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
                <div className="text-[11px] font-mono text-sky-400 mb-1">
                  CORE CONCEPT TAKEAWAY
                </div>
                <p className="text-sm font-medium text-white">
                  {currentScene.keyTakeaway}
                </p>
              </div>

              <div className="space-y-2.5">
                {sceneBeats.map((beat, idx) => {
                  const active = beat.globalIndex === currentBeatIndex;
                  return (
                    <button
                      key={beat.id}
                      onClick={() => jumpToBeat(beat.globalIndex)}
                      className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer space-y-1.5 ${
                        active
                          ? 'bg-sky-950/40 border-sky-500/60'
                          : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className={active ? 'text-sky-300 font-semibold' : 'text-slate-400'}>
                          Beat {idx + 1} · {beat.keyFormulaOrTerm}
                        </span>
                        <span className="text-slate-500 tabular-nums">
                          {formatTime(beat.startSec)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        {beat.voiceText.replace(/<breath>/g, '')}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}
