import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, Cpu, Lightbulb, ArrowRight } from 'lucide-react';

interface SceneProps {
  visualCue: number;
  isPlaying: boolean;
}

/* -------------------------------------------------------------------------- */
/* SCENE 01: ELIZA & THE ELIZA EFFECT (1966)                                  */
/* -------------------------------------------------------------------------- */
export const ElizaScene: React.FC<SceneProps> = ({ visualCue }) => {
  const messages = [
    { role: 'human', text: 'I feel nobody understands me.' },
    { role: 'eliza', text: 'Why do you think nobody understands you?' },
    { role: 'human', text: 'I often feel stressed about studies.' },
    { role: 'eliza', text: 'Do you often feel stressed about studies?' },
    { role: 'human', text: 'Sometimes I feel very tired.' },
    { role: 'eliza', text: 'Why do you feel very tired?' },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="eliza-chat"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl space-y-2.5"
          >
            <div className="text-xs font-mono text-sky-400 tracking-wide mb-2">
              CONVERSATION LOG · WHO IS HUMAN?
            </div>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: msg.role === 'human' ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.35, duration: 0.35 }}
                className={`flex ${msg.role === 'human' ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${
                    msg.role === 'human'
                      ? 'bg-slate-800/90 text-slate-100 border border-slate-700'
                      : 'bg-sky-600 text-white shadow-lg shadow-sky-950/40'
                  }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="eliza-terminal"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="w-full max-w-2xl bg-[#07130a] border-2 border-emerald-500/40 rounded-xl p-5 font-mono text-xs sm:text-sm text-emerald-400 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-emerald-500/30 pb-2 mb-3 text-emerald-300">
              <span>ELIZA — MIT CAMBRIDGE · 1966</span>
              <span className="text-emerald-500">JOSEPH WEIZENBAUM</span>
            </div>
            <div className="space-y-1.5 leading-relaxed">
              <p className="text-emerald-500/80">ELIZA: How do you do. Please tell me your problem.</p>
              <p className="text-emerald-200">YOU: I feel depressed.</p>
              <p className="text-emerald-400">ELIZA: Do you enjoy being depressed?</p>
              <p className="text-emerald-200">YOU: I am unhappy when I think about my life.</p>
              <p className="text-emerald-400">ELIZA: Do you often think about your life?</p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-emerald-200"
              >
                YOU: I feel like nobody understands me.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="text-emerald-300 font-semibold"
              >
                ELIZA: Why do you think nobody understands you?
              </motion.p>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="eliza-trick"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  step: 'Step 1',
                  title: 'Match a pattern',
                  desc: 'Spot shape: "I often feel X."',
                  color: 'border-sky-500/40 bg-sky-950/30',
                },
                {
                  step: 'Step 2',
                  title: 'Flip the pronouns',
                  desc: '"I" → "you", "my" → "your", "me" → "you"',
                  color: 'border-cyan-500/40 bg-cyan-950/30',
                },
                {
                  step: 'Step 3',
                  title: 'Ask it back',
                  desc: '"Do you often feel X?"',
                  color: 'border-teal-500/40 bg-teal-950/30',
                },
              ].map((card, i) => (
                <motion.div
                  key={card.step}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.25 }}
                  className={`rounded-xl border p-4 ${card.color}`}
                >
                  <div className="text-xs font-mono text-sky-300 mb-1">{card.step}</div>
                  <div className="text-base font-semibold text-white mb-1">{card.title}</div>
                  <div className="text-xs text-slate-300">{card.desc}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap items-center justify-center gap-3 bg-slate-900/90 border border-slate-700 rounded-xl p-4 text-sm"
            >
              <span className="text-slate-200 font-mono">
                "<span className="text-amber-300">I</span> often feel{' '}
                <span className="text-sky-300">stressed about studies</span>."
              </span>
              <ArrowRight className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="text-emerald-300 font-mono font-medium">
                "Do <span className="text-amber-300">you</span> often feel{' '}
                <span className="text-sky-300">stressed about studies</span>?"
              </span>
            </motion.div>
          </motion.div>
        )}

        {visualCue >= 3 && (
          <motion.div
            key="eliza-effect"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
          >
            <div className="bg-slate-900/80 border border-slate-700 rounded-xl p-5 space-y-4">
              <div className="text-xs font-mono text-sky-400">THE ILLUSION LOOP</div>
              <div className="flex items-center justify-between gap-2 text-center text-xs">
                <div className="flex-1 bg-slate-800 rounded-lg p-3 border border-slate-700">
                  <div className="font-semibold text-white mb-1">User</div>
                  <div className="text-slate-300">"Nobody understands me."</div>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-400 shrink-0" />
                <div className="flex-1 bg-sky-950/60 rounded-lg p-3 border border-sky-500/40">
                  <div className="font-semibold text-sky-300 mb-1">ELIZA</div>
                  <div className="text-slate-200">"Why do you think...?"</div>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="flex-1 bg-amber-950/40 rounded-lg p-3 border border-amber-500/40">
                  <div className="font-semibold text-amber-300 mb-1">Human</div>
                  <div className="text-slate-200">"It understands me!"</div>
                </div>
              </div>
              <p className="text-xs text-slate-300 text-center pt-1">
                Understanding was in the <span className="text-amber-300 font-semibold">human</span>—not in the machine.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-700 rounded-xl p-5 space-y-3">
              <div className="text-xs font-mono text-slate-400">REALITY AUDIT</div>
              {[
                { ok: true, label: 'Sounded human' },
                { ok: false, label: 'Did not understand' },
                { ok: false, label: 'Did not learn' },
                { ok: false, label: 'Did not reason' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="flex items-center gap-3 text-sm"
                >
                  {item.ok ? (
                    <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" />
                    </span>
                  ) : (
                    <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                      <X className="w-4 h-4" />
                    </span>
                  )}
                  <span className={item.ok ? 'text-emerald-300 font-medium' : 'text-slate-300'}>
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 02: ALAN TURING & THE TURING TEST (1950)                             */
/* -------------------------------------------------------------------------- */
export const TuringTestScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [probeSent, setProbeSent] = useState(false);

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="turing-q"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="max-w-2xl text-center space-y-6"
          >
            <div className="text-xs font-mono text-sky-400">ALAN TURING · 1950</div>
            <div className="text-2xl sm:text-3xl font-bold text-slate-400 line-through decoration-rose-500 decoration-2">
              "Can machines think?"
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-slate-900 border border-sky-500/40 rounded-2xl p-6"
            >
              <div className="text-xs font-mono text-emerald-400 mb-2">TURING REFRAMES THE QUESTION</div>
              <div className="text-xl sm:text-2xl font-bold text-white">
                "Can a machine <span className="text-sky-400">imitate</span> human conversation?"
              </div>
              <p className="text-sm text-slate-300 mt-3">
                Do not ask what is happening inside. Judge the behaviour outside.
              </p>
            </motion.div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="turing-diagram"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl space-y-5"
          >
            <div className="flex flex-col items-center">
              <div className="bg-sky-950/80 border border-sky-400/50 rounded-xl px-6 py-3 text-center">
                <div className="text-xs font-mono text-sky-300">TEXT-ONLY INTERROGATOR</div>
                <div className="text-base font-bold text-white">JUDGE</div>
              </div>

              <div className="w-64 h-10 relative">
                <svg viewBox="0 0 260 40" className="w-full h-full">
                  <path d="M 130 0 L 130 18 L 45 18 L 45 38" fill="none" stroke="#38BDF8" strokeWidth="2" />
                  <path d="M 130 18 L 215 18 L 215 38" fill="none" stroke="#38BDF8" strokeWidth="2" />
                  <motion.circle
                    r="3.5"
                    fill="#F59E0B"
                    animate={{ cy: [4, 18, 36], cx: [130, 45, 45] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                  />
                  <motion.circle
                    r="3.5"
                    fill="#10B981"
                    animate={{ cy: [4, 18, 36], cx: [130, 215, 215] }}
                    transition={{ repeat: Infinity, duration: 1.8, delay: 0.9 }}
                  />
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-6 w-full max-w-lg">
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center">
                  <div className="text-xs font-mono text-slate-400">Hidden Participant A</div>
                  <div className="text-base font-bold text-emerald-300 mt-1">Human</div>
                  <div className="text-xs text-slate-400 mt-2">
                    {probeSent ? '"Haha, poetry is tricky on Mondays."' : 'Waiting for text prompt...'}
                  </div>
                </div>
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center">
                  <div className="text-xs font-mono text-slate-400">Hidden Participant B</div>
                  <div className="text-base font-bold text-sky-300 mt-1">Machine</div>
                  <div className="text-xs text-slate-400 mt-2">
                    {probeSent ? '"Tell me what you like about poetry?"' : 'Waiting for text prompt...'}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => setProbeSent((v) => !v)}
                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {probeSent ? 'Reset Blind Test' : 'Send Test Prompt to Both'}
              </button>
            </div>
          </motion.div>
        )}

        {visualCue >= 2 && (
          <motion.div
            key="turing-limits"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-5">
              <div className="text-xs font-mono text-emerald-400 mb-2">WHAT IT CHECKS</div>
              <div className="text-base font-semibold text-white mb-2">External Behaviour</div>
              <p className="text-sm text-slate-300">
                Can the machine sustain human-like conversation well enough to fool a judge?
              </p>
            </div>
            <div className="bg-rose-950/25 border border-rose-500/35 rounded-xl p-5">
              <div className="text-xs font-mono text-rose-400 mb-2">WHAT IT DOES NOT CHECK</div>
              <ul className="space-y-1.5 text-sm text-slate-200">
                <li className="flex items-center gap-2"><X className="w-4 h-4 text-rose-400" /> Understanding</li>
                <li className="flex items-center gap-2"><X className="w-4 h-4 text-rose-400" /> Emotion</li>
                <li className="flex items-center gap-2"><X className="w-4 h-4 text-rose-400" /> Consciousness</li>
                <li className="flex items-center gap-2"><X className="w-4 h-4 text-rose-400" /> Truth-awareness</li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 03: PAPER 1 — ALAN TURING (1936): UNIVERSAL MACHINE                  */
/* -------------------------------------------------------------------------- */
export const UniversalMachineScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [activeProg, setActiveProg] = useState<'A' | 'B' | 'C'>('A');

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="dog-rules"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-6 items-center"
          >
            <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 flex flex-col items-center">
              <svg viewBox="0 0 160 120" className="w-40 h-32">
                <motion.rect
                  x="22"
                  y="12"
                  width="116"
                  height="96"
                  rx="8"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  animate={{ strokeDashoffset: [0, -20] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                />
                {/* Stylized Dog Silhouette */}
                <circle cx="80" cy="56" r="22" fill="#D97706" />
                <ellipse cx="58" cy="54" rx="8" ry="16" fill="#92400E" />
                <ellipse cx="102" cy="54" rx="8" ry="16" fill="#92400E" />
                <circle cx="72" cy="52" r="3" fill="#0F172A" />
                <circle cx="88" cy="52" r="3" fill="#0F172A" />
                <ellipse cx="80" cy="61" rx="5" ry="3.5" fill="#0F172A" />
                <path d="M 74 68 Q 80 74 86 68" stroke="#0F172A" strokeWidth="2" fill="none" />
              </svg>
              <span className="text-xs font-mono text-emerald-400 mt-2">CLASSIFY: DOG</span>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-mono text-amber-400">HAND-CODING RULES FAILS</div>
              {['Ear shape?', 'Body size?', 'Fur texture?', 'Camera angle?', 'Lighting shadows?'].map(
                (rule, i) => (
                  <motion.div
                    key={rule}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="flex items-center justify-between bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2 text-sm text-slate-200"
                  >
                    <span>{rule}</span>
                    <span className="text-xs font-mono text-rose-400">∞ edge cases</span>
                  </motion.div>
                ),
              )}
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="universal-tape"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="space-y-2">
                {(['A', 'B', 'C'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setActiveProg(p)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                      activeProg === p
                        ? 'bg-emerald-950/60 border-emerald-400 text-white'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="font-mono font-semibold">Program {p}</div>
                    <div className="text-slate-400">
                      {p === 'A' ? 'Arithmetic Tape' : p === 'B' ? 'Game Logic Tape' : 'Language Tape'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex flex-col items-center justify-center bg-slate-900 border-2 border-emerald-500/50 rounded-2xl p-5 text-center">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                  className="mb-2 text-emerald-400"
                >
                  <Cpu className="w-9 h-9" />
                </motion.div>
                <div className="text-sm font-bold text-white">ONE UNIVERSAL MACHINE</div>
                <div className="text-xs font-mono text-emerald-300 mt-1">
                  Running Program {activeProg}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center space-y-2">
                <div className="text-xs font-mono text-sky-400">OUTPUT BEHAVIOUR</div>
                <div className="text-base font-semibold text-white">
                  Performs Computation {activeProg}
                </div>
                <p className="text-xs text-slate-400">
                  Same hardware, completely different capability just by changing instructions!
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue >= 2 && (
          <motion.div
            key="modern-laptop"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="text-center text-xs font-mono text-emerald-400">
              SAME HARDWARE · AI NOW EXISTS AS SOFTWARE
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { name: 'Calculator', sub: 'Math operations' },
                { name: 'Game Engine', sub: 'Physics & graphics' },
                { name: 'Web Browser', sub: 'Internet & HTML' },
                { name: 'Code Editor', sub: 'Write software' },
                { name: 'Chatbot Program', sub: 'Dialogue logic' },
                { name: 'AI Neural Model', sub: 'Learned weights' },
              ].map((app, i) => (
                <motion.div
                  key={app.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`rounded-xl border p-3.5 ${
                    i >= 4
                      ? 'bg-emerald-950/35 border-emerald-500/50'
                      : 'bg-slate-900 border-slate-700'
                  }`}
                >
                  <div className="text-sm font-semibold text-white">{app.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{app.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 04: PAPER 2 — CLAUDE SHANNON (1948): BITS & PREDICTION               */
/* -------------------------------------------------------------------------- */
export const ShannonInfoScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [selectedPrompt, setSelectedPrompt] = useState<'sun' | 'lottery'>('sun');

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="shannon-bits"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-3 gap-4 items-center"
          >
            <div className="space-y-2.5">
              {[
                { kind: 'TEXT', sample: '"Hello, how are you?"' },
                { kind: 'IMAGE', sample: 'Pixel RGB grid' },
                { kind: 'SOUND', sample: 'Audio waveform' },
              ].map((m) => (
                <div key={m.kind} className="bg-slate-900 border border-slate-700 rounded-xl p-3">
                  <div className="text-xs font-mono text-amber-400">{m.kind}</div>
                  <div className="text-sm text-slate-200">{m.sample}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="text-xs font-mono text-slate-400">SHANNON (1948)</div>
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className="w-12 h-12 rounded-full bg-emerald-600 text-white font-mono text-xl font-bold flex items-center justify-center"
                >
                  0
                </motion.div>
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, delay: 0.4 }}
                  className="w-12 h-12 rounded-full bg-sky-600 text-white font-mono text-xl font-bold flex items-center justify-center"
                >
                  1
                </motion.div>
              </div>
              <div className="text-xs text-slate-300 text-center">Common Digital Form</div>
            </div>

            <div className="bg-slate-900 border border-amber-500/40 rounded-xl p-4 text-center space-y-2">
              <div className="font-mono text-xs text-amber-300 leading-relaxed">
                01001000 01100101
                <br />
                10110101 00101101
              </div>
              <div className="text-sm font-semibold text-white">Store · Transmit · Process</div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="shannon-entropy-graph"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl bg-slate-900/90 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div>
                <div className="text-xs font-mono text-amber-400">SHANNON SURPRISE & ENTROPY GRAPH</div>
                <div className="text-sm font-semibold text-white">
                  Harder to predict = Higher information content
                </div>
              </div>
              <div className="flex gap-1.5 bg-slate-800 p-1 rounded-lg">
                <button
                  onClick={() => setSelectedPrompt('sun')}
                  className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                    selectedPrompt === 'sun' ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
                  }`}
                >
                  Predictable
                </button>
                <button
                  onClick={() => setSelectedPrompt('lottery')}
                  className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                    selectedPrompt === 'lottery' ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
                  }`}
                >
                  Unpredictable
                </button>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 text-sm font-mono text-slate-200">
              {selectedPrompt === 'sun'
                ? '1) The sun rose in the [ East ]'
                : '2) The lottery number is [ ??? ]'}
            </div>

            {/* Interactive SVG Entropy Comparison Bars */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Predictability (Probability of Next Token)</span>
                  <span className="font-mono tabular-nums text-emerald-400">
                    {selectedPrompt === 'sun' ? '99.4%' : '0.001%'}
                  </span>
                </div>
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-emerald-500 rounded-full"
                    animate={{ width: selectedPrompt === 'sun' ? '99%' : '4%' }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Information / Surprise Carried (Bits)</span>
                  <span className="font-mono tabular-nums text-amber-400">
                    {selectedPrompt === 'sun' ? '0.01 bits (Low)' : '23.2 bits (Very High)'}
                  </span>
                </div>
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-amber-500 rounded-full"
                    animate={{ width: selectedPrompt === 'sun' ? '6%' : '94%' }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue >= 2 && (
          <motion.div
            key="shannon-patterns"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl space-y-3"
          >
            <div className="text-xs font-mono text-amber-400">LANGUAGE CONTAINS REPEATED PATTERNS</div>
            {[
              { pre: '1) The capital of France is', ans: 'Paris' },
              { pre: '2) The cat sat on the', ans: 'mat' },
              { pre: '3) Once upon a', ans: 'time' },
            ].map((item, i) => (
              <motion.div
                key={item.ans}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.25 }}
                className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 flex items-center justify-between text-sm sm:text-base"
              >
                <span className="text-slate-200">{item.pre}</span>
                <span className="font-mono font-bold text-amber-300 bg-amber-950/50 border border-amber-500/40 px-3 py-1 rounded-md">
                  {item.ans}
                </span>
              </motion.div>
            ))}
            <p className="text-center text-sm text-sky-300 pt-2">
              If humans can learn these patterns, could a machine learn them too?
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 05: PAPER 3 — FRANK ROSENBLATT (1958): THE PERCEPTRON                */
/* -------------------------------------------------------------------------- */
export const PerceptronScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [sunny, setSunny] = useState(1);
  const [free, setFree] = useState(1);
  const [w1, setW1] = useState(visualCue >= 2 ? 1 : 0);
  const [w2, setW2] = useState(visualCue >= 2 ? 1 : 0);
  const threshold = 2;

  const activeW1 = visualCue === 2 && w1 === 0 && w2 === 0 ? 1 : w1;
  const activeW2 = visualCue === 2 && w1 === 0 && w2 === 0 ? 1 : w2;
  const score = sunny * activeW1 + free * activeW2;
  const decisionGo = score >= threshold;

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="perc-examples"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl space-y-4"
          >
            <div className="text-xs font-mono text-emerald-400">
              DECISION TASK · SHOULD I GO OUTSIDE?
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { cond: 'Sunny + Free', out: 'GO', ok: true },
                { cond: 'Sunny + Busy', out: 'STAY', ok: false },
                { cond: 'Cloudy + Free', out: 'STAY', ok: false },
                { cond: 'Cloudy + Busy', out: 'STAY (Inferred!)', ok: false },
              ].map((row, idx) => (
                <motion.div
                  key={row.cond}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex items-center justify-between"
                >
                  <span className="text-sm text-slate-200">{row.cond}</span>
                  <span
                    className={`font-mono text-sm font-bold ${
                      row.ok ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {row.out}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {(visualCue === 1 || visualCue === 2) && (
          <motion.div
            key="perc-sandbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-3xl bg-slate-900/90 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-mono text-emerald-400">
                INTERACTIVE PERCEPTRON NEURON · TRY CHANGING WEIGHTS
              </div>
              <div className="font-mono text-xs text-slate-300 tabular-nums">
                Score = ({sunny} × {activeW1}) + ({free} × {activeW2}) ={' '}
                <span className="text-white font-bold">{score}</span> (Threshold = {threshold})
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              {/* Inputs */}
              <div className="space-y-3">
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex items-center justify-between">
                  <span className="text-xs text-slate-300">Sunny = {sunny}</span>
                  <button
                    onClick={() => setSunny((v) => (v === 1 ? 0 : 1))}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 cursor-pointer"
                  >
                    {sunny ? 'Sunny (1)' : 'Cloudy (0)'}
                  </button>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex items-center justify-between">
                  <span className="text-xs text-slate-300">Free = {free}</span>
                  <button
                    onClick={() => setFree((v) => (v === 1 ? 0 : 1))}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-sky-300 cursor-pointer"
                  >
                    {free ? 'Free (1)' : 'Busy (0)'}
                  </button>
                </div>
              </div>

              {/* Weights */}
              <div className="space-y-3 bg-slate-950/70 border border-slate-800 rounded-lg p-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Weight w₁</span>
                    <span className="font-mono tabular-nums text-emerald-400">{activeW1}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={2}
                    step={0.5}
                    value={activeW1}
                    onChange={(e) => setW1(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>Weight w₂</span>
                    <span className="font-mono tabular-nums text-emerald-400">{activeW2}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={2}
                    step={0.5}
                    value={activeW2}
                    onChange={(e) => setW2(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Neuron Decision */}
              <div
                className={`rounded-xl border p-4 text-center ${
                  decisionGo
                    ? 'bg-emerald-950/40 border-emerald-500/50'
                    : 'bg-rose-950/35 border-rose-500/45'
                }`}
              >
                <div className="text-xs font-mono text-slate-300">OUTPUT</div>
                <div
                  className={`text-2xl font-bold mt-1 ${
                    decisionGo ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {decisionGo ? 'GO ✓' : 'STAY'}
                </div>
                <div className="text-xs text-slate-400 mt-1 tabular-nums">
                  {score} {decisionGo ? '≥' : '<'} {threshold}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue >= 3 && (
          <motion.div
            key="perc-loop"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="text-center text-xs font-mono text-emerald-400">
              THE 5-STEP LEARNING LOOP (STILL USED IN MODERN AI)
            </div>
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {[
                { n: '1', t: 'Guess', c: 'bg-indigo-600' },
                { n: '2', t: 'Compare', c: 'bg-amber-600' },
                { n: '3', t: 'Measure Errors', c: 'bg-rose-600' },
                { n: '4', t: 'Adjust Weights', c: 'bg-sky-600' },
                { n: '5', t: 'Repeat', c: 'bg-emerald-600' },
              ].map((s, i) => (
                <motion.div
                  key={s.n}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.35 }}
                  className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-center flex flex-col items-center"
                >
                  <div
                    className={`w-8 h-8 rounded-full ${s.c} text-white font-mono text-sm font-bold flex items-center justify-center mb-2`}
                  >
                    {s.n}
                  </div>
                  <div className="text-xs font-medium text-white">{s.t}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 06: PAPER 4 — MINSKY & PAPERT (1969): THE XOR WALL                   */
/* -------------------------------------------------------------------------- */
export const XorWallScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [swA, setSwA] = useState<0 | 1>(0);
  const [swB, setSwB] = useState<0 | 1>(1);
  const [lineOffset, setLineOffset] = useState(0.5);
  const lightOn = (swA ^ swB) === 1;

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="xor-switches"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-5 items-center"
          >
            <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 flex flex-col items-center space-y-4">
              <div className="text-xs font-mono text-rose-400">INTERACTIVE XOR PUZZLE</div>
              <div className="flex gap-4">
                <button
                  onClick={() => setSwA((v) => (v === 1 ? 0 : 1))}
                  className={`px-4 py-2 rounded-lg font-mono text-sm font-semibold border cursor-pointer ${
                    swA ? 'bg-sky-600 border-sky-400 text-white' : 'bg-slate-800 border-slate-600 text-slate-300'
                  }`}
                >
                  Switch A: {swA}
                </button>
                <button
                  onClick={() => setSwB((v) => (v === 1 ? 0 : 1))}
                  className={`px-4 py-2 rounded-lg font-mono text-sm font-semibold border cursor-pointer ${
                    swB ? 'bg-sky-600 border-sky-400 text-white' : 'bg-slate-800 border-slate-600 text-slate-300'
                  }`}
                >
                  Switch B: {swB}
                </button>
              </div>
              <div
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border ${
                  lightOn
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                <Lightbulb className="w-5 h-5" />
                <span className="font-mono font-bold">
                  Light: {lightOn ? 'ON (Exactly One)' : 'OFF'}
                </span>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden text-xs font-mono">
              <div className="grid grid-cols-3 bg-slate-800 px-3 py-2 text-slate-300 font-semibold">
                <span>Switch A</span>
                <span>Switch B</span>
                <span>Light (XOR)</span>
              </div>
              {[
                [0, 0, 'OFF'],
                [0, 1, 'ON'],
                [1, 0, 'ON'],
                [1, 1, 'OFF'],
              ].map(([a, b, res]) => (
                <div
                  key={`${a}${b}`}
                  className={`grid grid-cols-3 px-3 py-2 border-t border-slate-800 ${
                    swA === a && swB === b ? 'bg-sky-950/60 text-white' : 'text-slate-300'
                  }`}
                >
                  <span>{a}</span>
                  <span>{b}</span>
                  <span className={res === 'ON' ? 'text-amber-400 font-bold' : 'text-slate-400'}>
                    {res}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="xor-graph"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl bg-slate-900/90 border border-slate-700 rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-5 items-center"
          >
            <div>
              <svg viewBox="0 0 220 200" className="w-full max-w-[240px] mx-auto">
                {/* Axes */}
                <line x1="35" y1="165" x2="195" y2="165" stroke="#64748B" strokeWidth="2" />
                <line x1="35" y1="165" x2="35" y2="20" stroke="#64748B" strokeWidth="2" />
                <text x="115" y="190" fill="#94A3B8" fontSize="11" textAnchor="middle">
                  Switch A
                </text>
                <text x="14" y="95" fill="#94A3B8" fontSize="11" textAnchor="middle" transform="rotate(-90 14 95)">
                  Switch B
                </text>

                {/* Straight line cut that always fails */}
                <line
                  x1="25"
                  y1={170 - lineOffset * 130}
                  x2="185"
                  y2={185 - lineOffset * 90}
                  stroke="#F43F5E"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />

                {/* (0,0) OFF */}
                <circle cx="55" cy="145" r="8" fill="#475569" stroke="#CBD5E1" strokeWidth="2" />
                <text x="68" y="158" fill="#94A3B8" fontSize="10">(0,0) OFF</text>

                {/* (1,1) OFF */}
                <circle cx="155" cy="45" r="8" fill="#475569" stroke="#CBD5E1" strokeWidth="2" />
                <text x="140" y="32" fill="#94A3B8" fontSize="10">(1,1) OFF</text>

                {/* (0,1) ON */}
                <circle cx="55" cy="45" r="9" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2" />
                <text x="68" y="49" fill="#FCD34D" fontSize="10" fontWeight="bold">(0,1) ON</text>

                {/* (1,0) ON */}
                <circle cx="155" cy="145" r="9" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2" />
                <text x="155" y="162" fill="#FCD34D" fontSize="10" fontWeight="bold" textAnchor="middle">(1,0) ON</text>
              </svg>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono text-rose-400">WHY ONE NEURON FAILS</div>
              <div className="text-base font-bold text-white">
                One neuron can only make ONE straight cut
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                ON points (0,1) &amp; (1,0) lie diagonally opposite OFF points (0,0) &amp; (1,1). Try
                moving the threshold cut below—no straight line separates them!
              </p>
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Move Cut Line</span>
                  <span className="font-mono tabular-nums">{lineOffset.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={1.2}
                  step={0.05}
                  value={lineOffset}
                  onChange={(e) => setLineOffset(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="xor-hidden"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="text-xs font-mono text-emerald-400 text-center">
              THE SOLUTION · HIDDEN LAYER BREAKS XOR INTO 2 SIMPLE CUTS
            </div>
            <div className="grid grid-cols-3 gap-4 items-center text-center">
              <div className="space-y-3">
                <div className="bg-slate-800 border border-slate-600 rounded-lg py-2.5 text-sm font-semibold text-white">
                  Input A
                </div>
                <div className="bg-slate-800 border border-slate-600 rounded-lg py-2.5 text-sm font-semibold text-white">
                  Input B
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-sky-950/60 border border-sky-500/40 rounded-lg py-2.5 px-2 text-xs text-sky-200">
                  <div className="font-semibold text-white">Hidden Neuron 1</div>
                  At least one ON? (OR)
                </div>
                <div className="bg-sky-950/60 border border-sky-500/40 rounded-lg py-2.5 px-2 text-xs text-sky-200">
                  <div className="font-semibold text-white">Hidden Neuron 2</div>
                  Are both ON? (AND)
                </div>
              </div>
              <div className="bg-emerald-950/50 border border-emerald-500/50 rounded-xl py-5 px-3">
                <div className="text-xs font-mono text-emerald-400">OUTPUT LAYER</div>
                <div className="text-sm font-bold text-white mt-1">Exactly one? (XOR ✓)</div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue >= 3 && (
          <motion.div
            key="xor-deep-problem"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4 text-center"
          >
            <div className="text-xs font-mono text-rose-400">
              LAYERS SOLVED XOR — BUT CREATED A HARDER PROBLEM
            </div>
            <div className="flex items-center justify-center gap-2 sm:gap-4 text-xs font-mono">
              {['Inputs', 'Hidden 1', 'Hidden 2', 'Hidden 3', 'Output: WRONG ✕'].map((layer, idx) => (
                <React.Fragment key={layer}>
                  <div
                    className={`px-3 py-2 rounded-lg border ${
                      idx === 4
                        ? 'bg-rose-950/60 border-rose-500 text-rose-300'
                        : 'bg-slate-800 border-slate-600 text-slate-200'
                    }`}
                  >
                    {layer}
                  </div>
                  {idx < 4 && <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
                </React.Fragment>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
              {['Which weight?', 'Which neuron?', 'Which layer?', 'How much?'].map((q) => (
                <div key={q} className="bg-rose-950/30 border border-rose-500/30 rounded-lg py-2 text-rose-200">
                  {q}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
