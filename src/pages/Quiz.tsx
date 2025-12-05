import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { quizQuestions } from '../data/quiz';
import { useStore } from '../store/useStore';

export default function Quiz() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState<Record<number, { selected: number; correct: boolean }>>({});
  const [finished, setFinished] = useState(false);

  const { setQuizScore, quizScore, quizCompleted } = useStore();

  const question = quizQuestions[currentIndex];
  const isLastQuestion = currentIndex === quizQuestions.length - 1;
  const correctCount = Object.values(answers).filter((a) => a.correct).length;

  const handleSelect = (optionIndex: number) => {
    if (answered) return;
    setSelectedAnswer(optionIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    const isCorrect = selectedAnswer === question.correct;
    setAnswers((prev) => ({
      ...prev,
      [question.id]: { selected: selectedAnswer, correct: isCorrect },
    }));
    setAnswered(true);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      const finalScore = Object.values(answers).filter((a) => a.correct).length;
      setQuizScore(finalScore);
      setFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    }
  };

  const resetQuiz = () => {
    setStarted(false);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setAnswers({});
    setFinished(false);
  };

  // Start Screen
  if (!started) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg w-full"
        >
          <div className="bg-gradient-to-br from-indigo-900/60 to-purple-900/60 backdrop-blur-sm rounded-3xl p-8 border border-indigo-500/30 shadow-2xl shadow-indigo-500/10">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30">
                <span className="text-4xl">📝</span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">Knowledge Check</h1>
              <p className="text-indigo-300">Test your understanding of triangle congruence</p>
            </div>

            <div className="space-y-3 mb-8">
              {[
                { icon: '📊', text: `${quizQuestions.length} questions` },
                { icon: '🎯', text: 'SSS, SAS, ASA, AAS, HL criteria' },
                { icon: '💡', text: 'Explanations after each answer' },
                { icon: '⏱️', text: 'No time limit' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-indigo-950/50 rounded-xl px-4 py-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-indigo-200">{item.text}</span>
                </div>
              ))}
            </div>

            {quizCompleted && (
              <div className="bg-green-500/20 border border-green-500/40 rounded-xl p-4 mb-6 text-center">
                <p className="text-green-400">
                  Previous best: <span className="font-bold text-lg">{quizScore}/{quizQuestions.length}</span>
                </p>
              </div>
            )}

            <button
              onClick={() => setStarted(true)}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-bold rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 active:translate-y-0"
            >
              Start Quiz
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Results Screen
  if (finished) {
    const percentage = Math.round((correctCount / quizQuestions.length) * 100);
    const grade = percentage >= 90 ? 'A' : percentage >= 80 ? 'B' : percentage >= 70 ? 'C' : percentage >= 60 ? 'D' : 'F';

    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full"
        >
          <div className="bg-gradient-to-br from-indigo-900/60 to-purple-900/60 backdrop-blur-sm rounded-3xl p-8 border border-indigo-500/30 shadow-2xl">
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center mb-6 ${
                  percentage >= 80
                    ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                    : percentage >= 60
                    ? 'bg-gradient-to-br from-yellow-500 to-orange-600'
                    : 'bg-gradient-to-br from-red-500 to-rose-600'
                } shadow-lg`}
              >
                <div className="text-center">
                  <div className="text-4xl font-black text-white">{grade}</div>
                  <div className="text-white/80 text-sm font-medium">{percentage}%</div>
                </div>
              </motion.div>

              <h2 className="text-2xl font-bold text-white mb-2">
                {percentage >= 80 ? 'Excellent Work!' : percentage >= 60 ? 'Good Effort!' : 'Keep Practicing!'}
              </h2>
              <p className="text-indigo-300">
                You got <span className="text-white font-bold">{correctCount}</span> out of{' '}
                <span className="text-white font-bold">{quizQuestions.length}</span> correct
              </p>
            </div>

            {/* Quick Review */}
            <div className="bg-indigo-950/50 rounded-xl p-4 mb-6 max-h-48 overflow-y-auto">
              <h3 className="text-indigo-400 font-semibold mb-3 text-sm uppercase tracking-wide">Quick Review</h3>
              <div className="space-y-2">
                {quizQuestions.map((q, i) => {
                  const answer = answers[q.id];
                  const isCorrect = answer?.correct;
                  return (
                    <div
                      key={q.id}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                        isCorrect ? 'bg-green-500/10' : 'bg-red-500/10'
                      }`}
                    >
                      <span className={`text-lg ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                        {isCorrect ? '✓' : '✗'}
                      </span>
                      <span className="text-indigo-300 text-sm truncate">Q{i + 1}: {q.question.slice(0, 40)}...</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={resetQuiz}
                className="py-3 bg-indigo-800 text-indigo-200 font-semibold rounded-xl hover:bg-indigo-700 transition-all"
              >
                Try Again
              </button>
              <Link
                to="/proofs"
                className="py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all text-center"
              >
                Practice Proofs
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Question Screen
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-24">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-indigo-400 text-sm font-medium">
            Question {currentIndex + 1} of {quizQuestions.length}
          </span>
          <span className="text-indigo-400 text-sm">
            {correctCount} correct
          </span>
        </div>
        <div className="h-2 bg-indigo-900/50 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / quizQuestions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        {/* Question dots */}
        <div className="flex justify-center gap-1.5 mt-3">
          {quizQuestions.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${
                i < currentIndex
                  ? answers[quizQuestions[i].id]?.correct
                    ? 'bg-green-500'
                    : 'bg-red-500'
                  : i === currentIndex
                  ? 'bg-indigo-400 w-6'
                  : 'bg-indigo-800'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-2xl p-6 border border-indigo-500/30 shadow-xl"
        >
          <h2 className="text-xl font-semibold text-white mb-6 leading-relaxed">
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {question.options.map((option, i) => {
              const isSelected = selectedAnswer === i;
              const isCorrect = i === question.correct;
              const showResult = answered;

              return (
                <motion.button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={answered}
                  whileHover={!answered ? { scale: 1.02 } : {}}
                  whileTap={!answered ? { scale: 0.98 } : {}}
                  className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${
                    showResult
                      ? isCorrect
                        ? 'border-green-500 bg-green-500/20 text-green-300'
                        : isSelected
                        ? 'border-red-500 bg-red-500/20 text-red-300'
                        : 'border-indigo-700/30 text-indigo-500'
                      : isSelected
                      ? 'border-indigo-400 bg-indigo-500/30 text-white'
                      : 'border-indigo-700/50 text-indigo-200 hover:border-indigo-500 hover:bg-indigo-500/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                        showResult
                          ? isCorrect
                            ? 'bg-green-500 text-white'
                            : isSelected
                            ? 'bg-red-500 text-white'
                            : 'bg-indigo-800 text-indigo-400'
                          : isSelected
                          ? 'bg-indigo-500 text-white'
                          : 'bg-indigo-800 text-indigo-400'
                      }`}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {showResult && isCorrect && <span className="text-green-400 text-xl">✓</span>}
                    {showResult && isSelected && !isCorrect && <span className="text-red-400 text-xl">✗</span>}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6"
              >
                <div
                  className={`p-4 rounded-xl ${
                    answers[question.id]?.correct
                      ? 'bg-green-500/10 border border-green-500/30'
                      : 'bg-orange-500/10 border border-orange-500/30'
                  }`}
                >
                  <p className="text-sm font-semibold text-indigo-300 mb-1">
                    {answers[question.id]?.correct ? '✨ Correct!' : '💡 Explanation:'}
                  </p>
                  <p className="text-indigo-200 text-sm leading-relaxed">{question.explanation}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Button */}
          {!answered ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:from-green-500 hover:to-emerald-500 transition-all shadow-lg shadow-green-500/20"
            >
              {isLastQuestion ? 'See Results' : 'Next Question →'}
            </button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
