import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Lock } from 'lucide-react';

interface SceneProps {
  visualCue: number;
  isPlaying: boolean;
}

/* -------------------------------------------------------------------------- */
/* SCENE 07: PAPER 5 — LESLIE LAMPORT (1978): LOGICAL CLOCKS                  */
/* -------------------------------------------------------------------------- */
export const LamportClocksScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [pCounter, setPCounter] = useState(2);
  const [qCounter, setQCounter] = useState(3);
  const [lastMsgTs, setLastMsgTs] = useState(2);

  const triggerP = () => setPCounter((c) => c + 1);
  const sendPtoQ = () => {
    const nextP = pCounter + 1;
    setPCounter(nextP);
    setLastMsgTs(nextP);
    setQCounter((q) => Math.max(q, nextP) + 1);
  };

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="lamport-skew"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="text-xs font-mono text-violet-400">
              PHYSICAL CLOCK SKEW PARADOX
            </div>
            <div className="grid grid-cols-3 gap-3 items-center text-center">
              <div className="bg-slate-950 border border-sky-500/40 rounded-xl p-4">
                <div className="text-sm font-bold text-white">Computer P</div>
                <div className="text-xs font-mono text-sky-400 mt-1">Clock: 10:05</div>
                <div className="text-xs text-slate-300 mt-2">Sends Message</div>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xs font-mono text-amber-400 mb-1">Network Delay</span>
                <motion.div
                  animate={{ x: [-12, 12, -12] }}
                  transition={{ repeat: Infinity, duration: 1.8 }}
                  className="text-sky-400"
                >
                  <ArrowRight className="w-6 h-6" />
                </motion.div>
              </div>
              <div className="bg-slate-950 border border-emerald-500/40 rounded-xl p-4">
                <div className="text-sm font-bold text-white">Computer Q</div>
                <div className="text-xs font-mono text-rose-400 mt-1">Clock: 10:02</div>
                <div className="text-xs text-slate-300 mt-2">Receives Message</div>
              </div>
            </div>
            <div className="bg-rose-950/35 border border-rose-500/40 rounded-lg p-3 text-center text-xs sm:text-sm text-rose-200">
              Logs falsely show: <span className="font-bold">Receive (10:02) happened BEFORE Send (10:05)!</span>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="lamport-algo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-mono text-violet-400">
                LAMPORT LOGICAL COUNTER SIMULATOR
              </div>
              <div className="font-mono text-xs text-emerald-300">
                Rule: Q_new = max(Q_local, msg_ts) + 1
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center text-center">
              <div className="bg-slate-950 border border-sky-500/40 rounded-xl p-4 space-y-2">
                <div className="text-sm font-bold text-white">Computer P</div>
                <div className="text-2xl font-mono font-bold text-sky-400 tabular-nums">
                  {pCounter}
                </div>
                <button
                  onClick={triggerP}
                  className="w-full py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 cursor-pointer"
                >
                  Local Event (+1)
                </button>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <div className="bg-violet-950/60 border border-violet-500/50 rounded-lg px-3 py-1.5 text-xs font-mono text-violet-200">
                  Attached ts = {lastMsgTs}
                </div>
                <button
                  onClick={sendPtoQ}
                  className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-medium text-white cursor-pointer"
                >
                  Send Message P → Q
                </button>
              </div>

              <div className="bg-slate-950 border border-emerald-500/40 rounded-xl p-4 space-y-2">
                <div className="text-sm font-bold text-white">Computer Q</div>
                <div className="text-2xl font-mono font-bold text-emerald-400 tabular-nums">
                  {qCounter}
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Receive ({qCounter}) &gt; Send ({lastMsgTs}) ✓
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue >= 2 && (
          <motion.div
            key="lamport-gpu"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4 text-center"
          >
            <div className="text-xs font-mono text-violet-400">
              INFRASTRUCTURE FOR DISTRIBUTED AI TRAINING
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {['GPU Node 1', 'GPU Node 2', 'GPU Node 3', 'GPU Node 4'].map((gpu, i) => (
                <motion.div
                  key={gpu}
                  animate={{
                    borderColor: [
                      'rgba(139,92,246,0.3)',
                      'rgba(139,92,246,0.85)',
                      'rgba(139,92,246,0.3)',
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 2, delay: i * 0.4 }}
                  className="bg-slate-950 border rounded-xl p-3"
                >
                  <div className="text-xs font-semibold text-white">{gpu}</div>
                  <div className="text-[11px] font-mono text-violet-300 mt-1">Gradient Sync</div>
                </motion.div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              Lamport’s contribution is{' '}
              <span className="text-white font-semibold">supporting infrastructure</span>—letting
              thousands of GPUs coordinate updates reliably.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 08: PAPER 6 — BACKPROPAGATION & GRADIENT DESCENT (1986)              */
/* -------------------------------------------------------------------------- */
export const BackpropGradientScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [stepIdx, setStepIdx] = useState(1);

  // Upward-opening loss valley: y_svg = 132 - 0.014 * (x - 135)^2? Wait:
  // In SVG, smaller y is HIGHER (higher error), larger y is LOWER (lower error, bottom of valley)!
  // So Error(x) = minimum at bottom (y_svg = 128 at x = 135), and goes UP (smaller y_svg = 28) at edges!
  const lossY = (x: number) => 128 - 0.015 * (x - 135) * (x - 135);
  const steps = [
    { x: 60, label: 'Initial Guess (High Error)', slope: 'Steep negative slope' },
    { x: 84, label: 'Step 1 Downhill', slope: 'Moderate negative slope' },
    { x: 108, label: 'Step 2 Downhill', slope: 'Gentle negative slope' },
    { x: 135, label: 'Valley Minimum (Lower Error)', slope: 'Slope ≈ 0' },
  ];
  const current = steps[stepIdx];
  const ballY = lossY(current.x);

  const curvePoints = Array.from({ length: 35 }, (_, i) => {
    const x = 45 + i * 5;
    const y = lossY(x);
    return `${x},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="bp-blame"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="text-xs font-mono text-pink-400">
              THE CREDIT ASSIGNMENT PROBLEM (HINTON · 1986)
            </div>
            <div className="flex items-center justify-between gap-4 bg-slate-950 rounded-xl p-4 border border-slate-800">
              <div className="text-center">
                <div className="text-xs font-mono text-slate-400">INPUT IMAGE</div>
                <div className="text-lg font-bold text-amber-300 mt-1">DOG</div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500" />
              <div className="text-center">
                <div className="text-xs font-mono text-slate-400">3-LAYER NETWORK</div>
                <div className="text-xs text-slate-300 mt-1">Hidden Weights</div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500" />
              <div className="bg-rose-950/60 border border-rose-500/50 rounded-lg px-4 py-2 text-center">
                <div className="text-sm font-bold text-rose-400">CAT ✕</div>
                <div className="text-[11px] text-rose-200">Wrong Prediction</div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 text-center">
              Like a failed group project,{' '}
              <span className="text-pink-300 font-semibold">
                not every weight deserves equal blame.
              </span>
            </p>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="bp-flow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-3"
          >
            <div className="text-xs font-mono text-pink-400">
              BACKPROPAGATION · PROPORTIONAL ERROR BLAME
            </div>
            {[
              {
                w: 'Weight A',
                role: 'Pushed strongly toward CAT',
                corr: 'LARGE correction',
                bar: '90%',
                color: 'bg-rose-500',
              },
              {
                w: 'Weight C',
                role: 'Pushed slightly toward CAT',
                corr: 'SMALL correction',
                bar: '38%',
                color: 'bg-amber-500',
              },
              {
                w: 'Weight B',
                role: 'Barely influenced answer',
                corr: 'TINY correction',
                bar: '10%',
                color: 'bg-sky-500',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.w}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="bg-slate-950 border border-slate-800 rounded-lg p-3"
              >
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-white">
                    {item.w}: <span className="text-slate-400 font-normal">{item.role}</span>
                  </span>
                  <span className="font-mono text-pink-300">{item.corr}</span>
                </div>
                <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: item.bar }}
                    transition={{ duration: 0.6, delay: idx * 0.15 }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="gradient-curve"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-5 items-center"
          >
            <div>
              <svg viewBox="0 0 245 165" className="w-full">
                <line x1="30" y1="142" x2="230" y2="142" stroke="#64748B" strokeWidth="2" />
                <line x1="30" y1="142" x2="30" y2="14" stroke="#64748B" strokeWidth="2" />
                <text x="130" y="159" fill="#94A3B8" fontSize="10" textAnchor="middle">
                  Weights
                </text>
                <text
                  x="14"
                  y="78"
                  fill="#94A3B8"
                  fontSize="10"
                  textAnchor="middle"
                  transform="rotate(-90 14 78)"
                >
                  Error
                </text>

                {/* Loss Valley Curve */}
                <polyline
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  points={curvePoints}
                />

                {/* Valley Minimum Marker */}
                <circle cx="135" cy="128" r="5" fill="#10B981" />
                <text x="135" y="118" fill="#10B981" fontSize="9" textAnchor="middle">
                  Lower Error
                </text>

                {/* Current Weight Ball */}
                <motion.circle
                  animate={{ cx: current.x, cy: ballY }}
                  transition={{ type: 'spring', stiffness: 140, damping: 16 }}
                  r="7"
                  fill="#EC4899"
                  stroke="#FCE7F3"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono text-pink-400">GRADIENT DESCENT</div>
              <div className="text-base font-bold text-white">{current.label}</div>
              <div className="text-xs font-mono text-slate-300">{current.slope}</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Backpropagation asks: <span className="text-white">which way is downhill?</span>{' '}
                Gradient descent moves each weight one small step down the slope.
              </p>
              <button
                onClick={() => setStepIdx((i) => (i + 1) % steps.length)}
                className="px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-500 text-xs font-medium text-white cursor-pointer"
              >
                {stepIdx === steps.length - 1 ? 'Reset to Top' : 'Take Downhill Step →'}
              </button>
            </div>
          </motion.div>
        )}

        {visualCue >= 3 && (
          <motion.div
            key="bp-loop"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="text-center text-xs font-mono text-pink-400">
              DEEP NETWORKS BECAME TRAINABLE
            </div>
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {[
                { n: '1', t: 'Forward Pass' },
                { n: '2', t: 'Prediction + Loss' },
                { n: '3', t: 'Backpropagation' },
                { n: '4', t: 'Weight Update' },
                { n: '5', t: 'Repeat' },
              ].map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12 }}
                  className="bg-slate-900 border border-pink-500/35 rounded-xl p-3 text-center"
                >
                  <div className="w-7 h-7 mx-auto rounded-full bg-pink-600 text-white font-mono text-xs font-bold flex items-center justify-center mb-1.5">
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
/* SCENE 09: PAPER 7 — PAGE & BRIN (1998): PAGERANK                           */
/* -------------------------------------------------------------------------- */
export const PageRankScene: React.FC<SceneProps> = ({ visualCue }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="pr-web"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 flex items-center justify-between">
              <span className="font-mono text-sm text-slate-200">learn programming</span>
              <span className="bg-sky-600 text-white text-xs font-medium px-3 py-1 rounded">
                Search
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              {[
                'Beginner Guide',
                'Top Languages',
                'Complete Course',
                'JS Tutorial',
                'Python Basics',
                'Coding Notes',
              ].map((p, i) => (
                <motion.div
                  key={p}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 text-slate-200"
                >
                  <div className="font-semibold">{p}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Match #{i + 1}</div>
                </motion.div>
              ))}
            </div>
            <div className="text-center text-xs font-mono text-amber-400">
              MILLIONS OF PAGES MATCH — WHICH ONES MATTER MOST?
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="pr-votes"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="text-xs font-mono text-sky-400">
              LINK AS A VOTE · NOT EVERY VOTE IS EQUAL
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div className="space-y-3">
                <div className="bg-slate-950 border border-slate-700 rounded-lg p-3">
                  <div className="text-xs font-semibold text-slate-300">Random Blog</div>
                  <div className="text-[11px] text-slate-400">Weak link vote →</div>
                </div>
                <div className="bg-sky-950/60 border border-sky-400/60 rounded-lg p-3">
                  <div className="text-xs font-semibold text-white">Major University</div>
                  <div className="text-[11px] text-sky-300">High authority vote ━━▶</div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center space-y-2 text-center">
                <div className="text-[11px] font-mono text-slate-400">WEIGHTED GRAPH</div>
                <div className="w-full h-1 bg-slate-700 rounded" />
                <div className="w-full h-2.5 bg-sky-500 rounded shadow-lg shadow-sky-500/30" />
                <div className="text-[11px] text-sky-300">Stronger Authority Boost</div>
              </div>

              <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 text-center">
                <div className="text-xs font-mono text-emerald-400">RANK #1</div>
                <div className="text-sm font-bold text-white mt-1">Target Page B</div>
                <div className="text-xs text-slate-300 mt-1">Trusted by authority</div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue >= 2 && (
          <motion.div
            key="pr-data"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-3"
          >
            <div className="text-xs font-mono text-sky-400">
              PAGERANK CONNECTION TO AI: DATA INFRASTRUCTURE
            </div>
            {[
              { step: '1. PageRank', desc: 'Helped rank and organize the chaotic web' },
              { step: '2. Search Systems', desc: 'Crawled, indexed, and stored massive amounts of text' },
              { step: '3. Later AI & LLMs', desc: 'Trained on that massive digital-data ecosystem' },
            ].map((row, idx) => (
              <motion.div
                key={row.step}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
              >
                <span className="font-mono font-semibold text-sky-300 shrink-0">{row.step}</span>
                <span className="text-slate-200 text-right">{row.desc}</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 10: PAPER 8 — ALEXNET (2012): IMAGENET + GPUS                        */
/* -------------------------------------------------------------------------- */
export const AlexNetScene: React.FC<SceneProps> = ({ visualCue }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="alex-missing"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl space-y-4"
          >
            <div className="text-xs font-mono text-emerald-400 text-center">
              BEFORE 2012: PIECES EXISTED SEPARATELY
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="bg-emerald-950/35 border border-emerald-500/40 rounded-xl p-4">
                <div className="font-mono text-emerald-400 text-xs">READY</div>
                <div className="font-semibold text-white mt-1">Backpropagation (1986)</div>
              </div>
              <div className="bg-emerald-950/35 border border-emerald-500/40 rounded-xl p-4">
                <div className="font-mono text-emerald-400 text-xs">READY</div>
                <div className="font-semibold text-white mt-1">Growing Web Data</div>
              </div>
              <div className="bg-amber-950/35 border border-amber-500/45 rounded-xl p-4">
                <div className="font-mono text-amber-400 text-xs">MISSING INGREDIENT 1</div>
                <div className="font-semibold text-white mt-1">Large Labelled Datasets</div>
              </div>
              <div className="bg-amber-950/35 border border-amber-500/45 rounded-xl p-4">
                <div className="font-mono text-amber-400 text-xs">MISSING INGREDIENT 2</div>
                <div className="font-semibold text-white mt-1">Fast Parallel Compute</div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="alex-recipe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="text-xs font-mono text-emerald-400 text-center">
              2012 · ALEXNET BROUGHT THEM TOGETHER
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="bg-slate-950 border border-sky-500/40 rounded-xl p-4">
                <div className="text-xs font-mono text-sky-400">ARCHITECTURE</div>
                <div className="text-base font-bold text-white mt-1">Deep CNN</div>
                <div className="text-xs text-slate-400 mt-1">Convolutional layers</div>
              </div>
              <div className="bg-slate-950 border border-emerald-500/40 rounded-xl p-4">
                <div className="text-xs font-mono text-emerald-400">DATA</div>
                <div className="text-base font-bold text-white mt-1">ImageNet</div>
                <div className="text-xs text-slate-400 mt-1">Millions of labelled images</div>
              </div>
              <div className="bg-slate-950 border border-violet-500/40 rounded-xl p-4">
                <div className="text-xs font-mono text-violet-400">COMPUTE</div>
                <div className="text-base font-bold text-white mt-1">Two Gaming GPUs</div>
                <div className="text-xs text-slate-400 mt-1">Parallel matrix multiplications</div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue >= 2 && (
          <motion.div
            key="alex-chart"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="text-xs font-mono text-emerald-400">
              IMAGENET RECOGNITION BREAKTHROUGH (2012)
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Before AlexNet (Classical Handcrafted Features)</span>
                  <span className="font-mono tabular-nums text-slate-400">74.2% Top-5 Accuracy</span>
                </div>
                <div className="h-5 bg-slate-800 rounded-lg overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '52%' }}
                    transition={{ duration: 0.7 }}
                    className="h-full bg-slate-500 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white font-semibold">AlexNet (Deep CNN + ImageNet + 2 GPUs)</span>
                  <span className="font-mono tabular-nums text-emerald-400 font-bold">
                    84.7% Top-5 Accuracy (Massive Leap!)
                  </span>
                </div>
                <div className="h-5 bg-slate-800 rounded-lg overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '90%' }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                    className="h-full bg-emerald-500 rounded-lg"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 11: PAPER 9 — VASWANI ET AL. (2017): ATTENTION & TRANSFORMERS        */
/* -------------------------------------------------------------------------- */
export const AttentionTransformerScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [adjMode, setAdjMode] = useState<'big' | 'small'>('big');
  const activeMode = visualCue === 0 ? 'big' : adjMode;

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue <= 1 && (
          <motion.div
            key="attn-arc"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-mono text-indigo-400">
                SELF-ATTENTION RELEVANCE WEIGHTING (VASWANI ET AL. · 2017)
              </div>
              <div className="flex gap-1.5 bg-slate-800 p-1 rounded-lg">
                <button
                  onClick={() => setAdjMode('big')}
                  className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                    activeMode === 'big' ? 'bg-indigo-600 text-white' : 'text-slate-300'
                  }`}
                >
                  "...too BIG"
                </button>
                <button
                  onClick={() => setAdjMode('small')}
                  className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                    activeMode === 'small' ? 'bg-indigo-600 text-white' : 'text-slate-300'
                  }`}
                >
                  "...too SMALL"
                </button>
              </div>
            </div>

            {/* Interactive SVG Attention Arcs */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
              <svg viewBox="0 0 560 110" className="w-full">
                {/* Arc from "it" (x=405) to "trophy" (x=78) */}
                <motion.path
                  d="M 405 64 Q 240 2 78 64"
                  fill="none"
                  stroke="#6366F1"
                  animate={{
                    strokeWidth: activeMode === 'big' ? 4.5 : 1.2,
                    opacity: activeMode === 'big' ? 1 : 0.3,
                  }}
                  transition={{ duration: 0.4 }}
                />
                {/* Arc from "it" (x=405) to "suitcase" (x=270) */}
                <motion.path
                  d="M 405 64 Q 338 14 270 64"
                  fill="none"
                  stroke="#38BDF8"
                  animate={{
                    strokeWidth: activeMode === 'small' ? 4.5 : 1.2,
                    opacity: activeMode === 'small' ? 1 : 0.3,
                  }}
                  transition={{ duration: 0.4 }}
                />
                <text x="240" y="16" fill="#A5B4FC" fontSize="11" textAnchor="middle">
                  {activeMode === 'big'
                    ? 'HIGH RELEVANCE: it → trophy (88%)'
                    : 'HIGH RELEVANCE: it → suitcase (89%)'}
                </text>

                {/* Sentence Tokens */}
                <text x="280" y="88" fill="#E2E8F0" fontSize="15" textAnchor="middle" fontFamily="monospace">
                  The{' '}
                  <tspan fill={activeMode === 'big' ? '#A5B4FC' : '#94A3B8'} fontWeight="bold">
                    trophy
                  </tspan>{' '}
                  did not fit in the{' '}
                  <tspan fill={activeMode === 'small' ? '#38BDF8' : '#94A3B8'} fontWeight="bold">
                    suitcase
                  </tspan>{' '}
                  because{' '}
                  <tspan fill="#F43F5E" fontWeight="bold">
                    it
                  </tspan>{' '}
                  was too{' '}
                  <tspan fill="#F59E0B" fontWeight="bold">
                    {activeMode === 'big' ? 'big.' : 'small.'}
                  </tspan>
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Attention weight on "trophy"</span>
                  <span className="font-mono tabular-nums text-indigo-300">
                    {activeMode === 'big' ? '0.88' : '0.11'}
                  </span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-indigo-500"
                    animate={{ width: activeMode === 'big' ? '88%' : '11%' }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Attention weight on "suitcase"</span>
                  <span className="font-mono tabular-nums text-sky-300">
                    {activeMode === 'small' ? '0.89' : '0.12'}
                  </span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-sky-500"
                    animate={{ width: activeMode === 'small' ? '89%' : '12%' }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue >= 2 && (
          <motion.div
            key="multi-head"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="text-xs font-mono text-indigo-400 text-center">
              MULTIPLE ATTENTION HEADS · SAME SENTENCE, DIFFERENT ANGLES
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { h: 'Head 1', q: 'Which noun does "it" refer to?', c: 'border-indigo-500/40 bg-indigo-950/30' },
                { h: 'Head 2', q: 'Which word is linked to the action?', c: 'border-sky-500/40 bg-sky-950/30' },
                { h: 'Head 3', q: 'What is the main topic?', c: 'border-emerald-500/40 bg-emerald-950/30' },
                { h: 'Head 4', q: 'What explains the reason?', c: 'border-amber-500/40 bg-amber-950/30' },
              ].map((head, i) => (
                <motion.div
                  key={head.h}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className={`rounded-xl border p-3.5 ${head.c}`}
                >
                  <div className="text-xs font-mono font-semibold text-white">{head.h}</div>
                  <div className="text-sm text-slate-200 mt-1">{head.q}</div>
                </motion.div>
              ))}
            </div>
            <div className="text-center text-xs text-slate-400">
              These roles are <span className="text-white font-semibold">learned automatically</span> across Transformer layers—not manually assigned.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 12: PAPER 10 — GPT-3 (2020), RELAY COMPLETE & MODERN LLM             */
/* -------------------------------------------------------------------------- */
export const Gpt3FinaleScene: React.FC<SceneProps> = ({ visualCue }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="gpt3-scale"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4"
          >
            <div className="text-xs font-mono text-teal-400">
              WHAT HAPPENS WHEN SCALE BECOMES ENORMOUS? (BROWN ET AL. · 2020)
            </div>
            <div className="space-y-3">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Perceptron (1958)</span>
                  <span className="font-mono tabular-nums text-emerald-400">2 parameters (weights)</span>
                </div>
                <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[3%] bg-emerald-500 rounded-full" />
                </div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">AlexNet (2012)</span>
                  <span className="font-mono tabular-nums text-sky-400">60 Million parameters</span>
                </div>
                <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[35%] bg-sky-500 rounded-full" />
                </div>
              </div>
              <div className="bg-slate-950 border border-teal-500/40 rounded-lg p-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white font-semibold">GPT-3 (2020) · Next-Token Prediction</span>
                  <span className="font-mono tabular-nums text-teal-300 font-bold">
                    175 BILLION parameters
                  </span>
                </div>
                <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '98%' }}
                    transition={{ duration: 0.9 }}
                    className="h-full bg-teal-400 rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="gpt3-incontext"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl space-y-4"
          >
            <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 space-y-2">
              <div className="text-xs font-mono text-slate-400">TRAINING (WEIGHTS CHANGE)</div>
              <div className="flex items-center justify-between text-xs sm:text-sm text-slate-200">
                <span>Error</span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
                <span>Backpropagation</span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
                <span className="text-amber-300 font-semibold">Weights Update</span>
              </div>
            </div>

            <div className="bg-teal-950/35 border border-teal-500/50 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-teal-300">
                  PROMPTING · IN-CONTEXT LEARNING
                </span>
                <span className="flex items-center gap-1 text-xs font-mono text-emerald-300">
                  <Lock className="w-3.5 h-3.5" /> Weights Frozen!
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 items-center text-center">
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs text-slate-200">
                  cat → tac
                  <br />
                  dog → god
                  <br />
                  bird → ?
                </div>
                <div className="text-xs text-teal-200 font-medium">
                  Pattern Inferred
                  <br />
                  (No Retraining)
                </div>
                <div className="bg-teal-600/25 border border-teal-400 rounded-lg p-3 font-mono text-lg font-bold text-teal-300">
                  drib ✓
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="relay-complete"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-3xl space-y-3"
          >
            <div className="text-center text-xs font-mono text-teal-400">
              THE RELAY IS COMPLETE · ALL 10 PAPERS THAT MADE AI
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
              {[
                { n: '1', name: 'Turing', y: '1936', r: 'Universal machine' },
                { n: '2', name: 'Shannon', y: '1948', r: 'Bits & prediction' },
                { n: '3', name: 'Rosenblatt', y: '1958', r: 'Perceptron weights' },
                { n: '4', name: 'Minsky', y: '1969', r: 'XOR & layers' },
                { n: '5', name: 'Lamport', y: '1978', r: 'Distributed order' },
                { n: '6', name: 'Hinton', y: '1986', r: 'Backpropagation' },
                { n: '7', name: 'Page & Brin', y: '1998', r: 'Web data graph' },
                { n: '8', name: 'AlexNet', y: '2012', r: 'ImageNet + GPUs' },
                { n: '9', name: 'Vaswani', y: '2017', r: 'Attention' },
                { n: '10', name: 'Brown et al.', y: '2020', r: 'GPT-3 scale' },
              ].map((p, idx) => (
                <motion.div
                  key={p.n}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  className={`rounded-lg border p-2.5 ${
                    idx < 5
                      ? 'bg-slate-900 border-slate-700'
                      : 'bg-teal-950/35 border-teal-500/40'
                  }`}
                >
                  <div className="font-mono text-[10px] text-slate-400">
                    #{p.n} · {p.y}
                  </div>
                  <div className="font-semibold text-white truncate">{p.name}</div>
                  <div className="text-[11px] text-slate-300 mt-0.5">{p.r}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {visualCue >= 3 && (
          <motion.div
            key="modern-llm-loop"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-5 items-center"
          >
            <div className="space-y-2">
              <div className="text-xs font-mono text-teal-400">INSIDE THE MODERN LLM</div>
              {[
                '1. Your Text',
                '2. Tokens',
                '3. Embeddings (Vectors)',
                '4. Transformer + Attention',
                '5. Next-Token Probabilities',
                '6. One Token Selected → Repeat ↻',
              ].map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.12 }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono border ${
                    i === 5
                      ? 'bg-teal-950/50 border-teal-500/50 text-teal-300 font-semibold'
                      : 'bg-slate-950 border-slate-800 text-slate-200'
                  }`}
                >
                  {s}
                </motion.div>
              ))}
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="text-xs font-mono text-slate-400">
                NEXT-TOKEN PROBABILITY DISTRIBUTION
              </div>
              <div className="text-xs text-slate-300 font-mono">
                "The cat sat on the <span className="text-teal-300 font-bold">___</span>"
              </div>
              {[
                { tok: 'mat', pct: 78, best: true },
                { tok: 'floor', pct: 12, best: false },
                { tok: 'rug', pct: 6, best: false },
                { tok: 'sofa', pct: 4, best: false },
              ].map((cand) => (
                <div key={cand.tok} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className={cand.best ? 'text-teal-300 font-bold' : 'text-slate-400'}>
                      "{cand.tok}" {cand.best && '✓ Selected'}
                    </span>
                    <span className="tabular-nums text-slate-300">{cand.pct}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cand.pct}%` }}
                      transition={{ duration: 0.7 }}
                      className={`h-full rounded-full ${
                        cand.best ? 'bg-teal-400' : 'bg-slate-600'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
