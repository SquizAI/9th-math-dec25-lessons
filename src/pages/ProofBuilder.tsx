import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { proofs } from '../data/proofs';
import { useStore } from '../store/useStore';

export default function ProofBuilder() {
  const [currentProofIndex, setCurrentProofIndex] = useState(0);
  const [placedReasons, setPlacedReasons] = useState<(string | null)[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [checkedResults, setCheckedResults] = useState<boolean[] | null>(null);

  const { completeProof, completedProofs } = useStore();
  const proof = proofs[currentProofIndex];

  // Initialize placed reasons when proof changes
  useState(() => {
    setPlacedReasons(new Array(proof.statements.length).fill(null));
    setFeedback(null);
    setCheckedResults(null);
  });

  const handleReasonClick = (reason: string) => {
    if (placedReasons.includes(reason)) return;
    setSelectedReason(selectedReason === reason ? null : reason);
  };

  const handleDropZoneClick = (index: number) => {
    if (selectedReason && !placedReasons.includes(selectedReason)) {
      const newPlaced = [...placedReasons];
      newPlaced[index] = selectedReason;
      setPlacedReasons(newPlaced);
      setSelectedReason(null);
      setCheckedResults(null);
      setFeedback(null);
    }
  };

  const clearSlot = (index: number) => {
    const newPlaced = [...placedReasons];
    newPlaced[index] = null;
    setPlacedReasons(newPlaced);
    setCheckedResults(null);
    setFeedback(null);
  };

  const checkProof = useCallback(() => {
    const results = placedReasons.map((reason, i) => reason === proof.reasons[i]);
    setCheckedResults(results);

    if (results.every(Boolean)) {
      setFeedback({ type: 'success', message: '🎉 Perfect! All reasons are correct!' });
      completeProof(proof.id);
    } else {
      const wrongCount = results.filter((r) => !r).length;
      setFeedback({
        type: 'error',
        message: `${wrongCount} reason${wrongCount > 1 ? 's' : ''} incorrect. Check the highlighted rows.`,
      });
    }
  }, [placedReasons, proof, completeProof]);

  const resetProof = () => {
    setPlacedReasons(new Array(proof.statements.length).fill(null));
    setFeedback(null);
    setSelectedReason(null);
    setCheckedResults(null);
  };

  const nextProof = () => {
    const nextIndex = (currentProofIndex + 1) % proofs.length;
    setCurrentProofIndex(nextIndex);
    setPlacedReasons(new Array(proofs[nextIndex].statements.length).fill(null));
    setFeedback(null);
    setSelectedReason(null);
    setCheckedResults(null);
  };

  const usedReasons = placedReasons.filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Interactive Proof Builder</h1>
            <p className="text-indigo-300">Click a reason, then click where it belongs</p>
          </div>
          <div className="flex items-center gap-2">
            {proofs.map((p, i) => (
              <button
                key={p.id}
                onClick={() => {
                  setCurrentProofIndex(i);
                  resetProof();
                }}
                className={`w-10 h-10 rounded-lg font-bold transition-all ${
                  i === currentProofIndex
                    ? 'bg-indigo-600 text-white'
                    : completedProofs.includes(i)
                    ? 'bg-green-600 text-white'
                    : 'bg-indigo-900/50 text-indigo-300 hover:bg-indigo-800'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Diagram Side */}
          <div className="bg-indigo-900/30 rounded-2xl p-6 border border-indigo-700/30">
            <h2 className="text-xl font-bold text-white mb-4">
              {proof.title}
              <span className="ml-2 px-2 py-1 bg-indigo-600 rounded text-sm font-normal">
                {proof.criterion}
              </span>
            </h2>

            {/* SVG Diagram */}
            <div className="bg-indigo-950/50 rounded-xl p-4 mb-6">
              <svg viewBox="0 0 460 200" className="w-full h-auto">
                {proof.diagram.triangles.map((tri, i) => (
                  <g key={i}>
                    <polygon
                      points={tri.points}
                      fill={`${tri.color}33`}
                      stroke={tri.color}
                      strokeWidth="2"
                    />
                    {tri.labels.map((label, j) => (
                      <text
                        key={j}
                        x={label.x}
                        y={label.y}
                        fill={tri.color}
                        fontSize="14"
                        fontWeight="bold"
                      >
                        {label.text}
                      </text>
                    ))}
                  </g>
                ))}
              </svg>
            </div>

            {/* Given/Prove */}
            <div className="space-y-3">
              <div className="bg-indigo-950/50 rounded-lg p-4">
                <p className="text-green-400 font-semibold mb-2">Given:</p>
                <ul className="space-y-1">
                  {proof.given.map((g, i) => (
                    <li key={i} className="text-indigo-200 text-sm">
                      • {g}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-indigo-950/50 rounded-lg p-4">
                <p className="text-orange-400 font-semibold">Prove:</p>
                <p className="text-indigo-200">{proof.prove}</p>
              </div>
            </div>
          </div>

          {/* Proof Table Side */}
          <div className="bg-indigo-900/30 rounded-2xl p-6 border border-indigo-700/30">
            <h2 className="text-xl font-bold text-white mb-4">Complete the Proof</h2>

            {/* Proof Table */}
            <div className="overflow-x-auto mb-6">
              <table className="w-full">
                <thead>
                  <tr className="bg-indigo-950/50">
                    <th className="px-3 py-2 text-left text-indigo-400 text-sm font-semibold w-10">
                      #
                    </th>
                    <th className="px-3 py-2 text-left text-indigo-400 text-sm font-semibold">
                      Statement
                    </th>
                    <th className="px-3 py-2 text-left text-indigo-400 text-sm font-semibold">
                      Reason
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {proof.statements.map((stmt, i) => (
                    <tr key={i} className="border-b border-indigo-800/30">
                      <td className="px-3 py-3 text-orange-400 font-bold">{i + 1}</td>
                      <td className="px-3 py-3 text-indigo-100">{stmt}</td>
                      <td className="px-3 py-3">
                        <motion.div
                          onClick={() => (placedReasons[i] ? clearSlot(i) : handleDropZoneClick(i))}
                          className={`min-h-[44px] rounded-lg border-2 border-dashed flex items-center justify-center px-3 py-2 cursor-pointer transition-all ${
                            checkedResults
                              ? checkedResults[i]
                                ? 'border-green-500 bg-green-500/20 text-green-400'
                                : 'border-red-500 bg-red-500/20 text-red-400'
                              : placedReasons[i]
                              ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                              : selectedReason
                              ? 'border-green-400 bg-green-400/10 text-indigo-400 hover:bg-green-400/20'
                              : 'border-indigo-600/50 text-indigo-500 hover:border-indigo-400'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {placedReasons[i] || 'Click to place reason'}
                        </motion.div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Reason Bank */}
            <div className="bg-indigo-950/50 rounded-xl p-4 mb-6">
              <p className="text-indigo-400 text-sm font-semibold mb-3 uppercase tracking-wide">
                Reason Bank (click to select)
              </p>
              <div className="flex flex-wrap gap-2">
                {proof.reasonBank.map((reason) => {
                  const isUsed = usedReasons.includes(reason);
                  const isSelected = selectedReason === reason;
                  return (
                    <motion.button
                      key={reason}
                      onClick={() => handleReasonClick(reason)}
                      disabled={isUsed}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        isUsed
                          ? 'bg-indigo-900/30 text-indigo-600 cursor-not-allowed opacity-50'
                          : isSelected
                          ? 'bg-green-500 text-white ring-2 ring-green-400 ring-offset-2 ring-offset-indigo-950'
                          : 'bg-indigo-800 text-indigo-200 hover:bg-indigo-700 hover:text-white'
                      }`}
                      whileHover={!isUsed ? { scale: 1.05 } : {}}
                      whileTap={!isUsed ? { scale: 0.95 } : {}}
                    >
                      {reason}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={checkProof}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-500 hover:to-emerald-500 transition-all shadow-lg"
              >
                Check My Proof
              </button>
              <button
                onClick={resetProof}
                className="px-6 py-3 bg-indigo-800 text-indigo-200 font-semibold rounded-xl hover:bg-indigo-700 transition-all"
              >
                Reset
              </button>
              <button
                onClick={nextProof}
                className="px-6 py-3 bg-indigo-800 text-indigo-200 font-semibold rounded-xl hover:bg-indigo-700 transition-all"
              >
                Next →
              </button>
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mt-4 p-4 rounded-xl ${
                    feedback.type === 'success'
                      ? 'bg-green-500/20 border border-green-500/50 text-green-400'
                      : 'bg-red-500/20 border border-red-500/50 text-red-400'
                  }`}
                >
                  {feedback.message}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
