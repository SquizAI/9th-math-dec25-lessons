import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { problems } from '../data/problems';
import { useStore } from '../store/useStore';

export default function Problems() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const { completeProblem, completedProblems } = useStore();
  const problem = problems[currentIndex];

  const checkAnswer = () => {
    const cleanAnswer = userAnswer.trim().replace(/[°cm]/g, '');
    if (cleanAnswer === problem.answer) {
      setFeedback({ type: 'success', message: '🎉 Correct!' });
      completeProblem(problem.id);
    } else {
      setFeedback({
        type: 'error',
        message: `Not quite. The answer is ${problem.answer}${problem.unit}. ${problem.hint}`,
      });
    }
  };

  const nextProblem = () => {
    setCurrentIndex((prev) => (prev + 1) % problems.length);
    setUserAnswer('');
    setShowHint(false);
    setFeedback(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') checkAnswer();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Problem Solving</h1>
            <p className="text-indigo-300">Apply congruence to find missing values</p>
          </div>
          <div className="flex items-center gap-2">
            {problems.map((p, i) => (
              <button
                key={p.id}
                onClick={() => {
                  setCurrentIndex(i);
                  setUserAnswer('');
                  setShowHint(false);
                  setFeedback(null);
                }}
                className={`w-10 h-10 rounded-lg font-bold transition-all ${
                  i === currentIndex
                    ? 'bg-indigo-600 text-white'
                    : completedProblems.includes(i)
                    ? 'bg-green-600 text-white'
                    : 'bg-indigo-900/50 text-indigo-300 hover:bg-indigo-800'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-indigo-900/30 rounded-2xl p-6 border border-indigo-700/30">
          {/* Problem Header */}
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-orange-500 text-white text-sm font-semibold rounded-full">
              Problem {currentIndex + 1}
            </span>
            <span className="text-indigo-400 text-sm">CPCTC Application</span>
          </div>

          {/* Problem Content */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <p className="text-indigo-100 text-lg leading-relaxed">{problem.text}</p>
            </div>
            <div className="bg-indigo-950/50 rounded-xl p-4 flex items-center justify-center">
              <div dangerouslySetInnerHTML={{ __html: problem.diagram }} />
            </div>
          </div>

          {/* Answer Input */}
          <div className="border-t border-indigo-700/30 pt-6">
            <label className="block text-indigo-400 text-sm font-medium mb-3">Your Answer:</label>
            <div className="flex flex-wrap gap-4 items-center mb-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => {
                    setUserAnswer(e.target.value);
                    setFeedback(null);
                  }}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter number"
                  className="w-40 px-4 py-3 bg-indigo-950/50 border border-indigo-700/50 rounded-xl text-white text-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
                {problem.unit && (
                  <span className="text-indigo-300 text-lg">{problem.unit}</span>
                )}
              </div>
              <button
                onClick={checkAnswer}
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-500 hover:to-emerald-500 transition-all shadow-lg"
              >
                Submit
              </button>
              <button
                onClick={() => setShowHint(!showHint)}
                className="px-4 py-3 text-indigo-300 hover:text-indigo-100 transition-colors flex items-center gap-2"
              >
                💡 {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
            </div>

            {/* Hint */}
            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-yellow-500/10 border-l-4 border-yellow-500 p-4 rounded-r-xl mb-4"
                >
                  <p className="text-yellow-300 text-sm">{problem.hint}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Feedback */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`p-4 rounded-xl ${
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

          {/* Next Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={nextProblem}
              className="px-6 py-3 bg-indigo-800 text-indigo-200 font-semibold rounded-xl hover:bg-indigo-700 transition-all"
            >
              Next Problem →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
