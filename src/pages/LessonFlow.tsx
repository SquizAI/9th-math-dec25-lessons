import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { lessons, getProofForLesson, getProblemForLesson } from '../data/lessons';
import { useStore } from '../store/useStore';

type Step = 'learn' | 'practice' | 'apply' | 'review';

const stepLabels: Record<Step, string> = {
  learn: 'Learn',
  practice: 'Practice',
  apply: 'Apply',
  review: 'Review',
};

const stepIcons: Record<Step, string> = {
  learn: '1',
  practice: '2',
  apply: '3',
  review: '4',
};

export default function LessonFlow() {
  const navigate = useNavigate();
  const {
    completedProofs,
    completedProblems,
    completedLessonSteps,
    completeProof,
    completeProblem,
    completeLessonStep,
    currentLesson,
    setCurrentLesson,
  } = useStore();

  const [currentStep, setCurrentStep] = useState<Step>('learn');
  const [selectedReasons, setSelectedReasons] = useState<(string | null)[]>([]);
  const [showProofResult, setShowProofResult] = useState(false);
  const [problemAnswer, setProblemAnswer] = useState('');
  const [showProblemResult, setShowProblemResult] = useState(false);
  const [isProblemCorrect, setIsProblemCorrect] = useState(false);

  const lesson = lessons[currentLesson];
  const proof = getProofForLesson(currentLesson);
  const problem = getProblemForLesson(currentLesson);

  // Reset state when lesson changes
  useEffect(() => {
    setCurrentStep('learn');
    setSelectedReasons([]);
    setShowProofResult(false);
    setProblemAnswer('');
    setShowProblemResult(false);
    setIsProblemCorrect(false);
  }, [currentLesson]);

  // Initialize selected reasons when proof changes
  useEffect(() => {
    if (proof) {
      setSelectedReasons(new Array(proof.statements.length).fill(null));
    }
  }, [proof]);

  const isProofComplete = proof && selectedReasons.every((r, i) => r === proof.reasons[i]);

  const handleSelectReason = (statementIndex: number, reason: string) => {
    const newReasons = [...selectedReasons];
    newReasons[statementIndex] = reason;
    setSelectedReasons(newReasons);
  };

  const handleCheckProof = () => {
    setShowProofResult(true);
    if (isProofComplete && proof) {
      completeProof(proof.id);
      completeLessonStep(currentLesson, 'practice');
    }
  };

  const handleCheckProblem = () => {
    if (!problem) return;
    const isCorrect = problemAnswer.trim() === problem.answer;
    setIsProblemCorrect(isCorrect);
    setShowProblemResult(true);
    if (isCorrect) {
      completeProblem(problem.id);
      completeLessonStep(currentLesson, 'apply');
    }
  };

  const handleNextStep = () => {
    if (currentStep === 'learn') {
      completeLessonStep(currentLesson, 'learn');
      setCurrentStep('practice');
    } else if (currentStep === 'practice') {
      setCurrentStep('apply');
    } else if (currentStep === 'apply') {
      setCurrentStep('review');
    } else if (currentStep === 'review') {
      completeLessonStep(currentLesson, 'review');
      if (currentLesson < lessons.length - 1) {
        setCurrentLesson(currentLesson + 1);
      } else {
        navigate('/real-world');
      }
    }
  };

  const handlePrevStep = () => {
    if (currentStep === 'practice') setCurrentStep('learn');
    else if (currentStep === 'apply') setCurrentStep('practice');
    else if (currentStep === 'review') setCurrentStep('apply');
  };

  const isStepComplete = (step: Step) => {
    const stepKey = `${currentLesson}-${step}`;
    return completedLessonSteps.includes(stepKey);
  };


  // Lesson selector for jumping between lessons
  const LessonSelector = () => (
    <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
      {lessons.map((l, i) => {
        const allStepsComplete = ['learn', 'practice', 'apply', 'review'].every(
          step => completedLessonSteps.includes(`${l.id}-${step}`)
        );
        return (
          <button
            key={l.id}
            onClick={() => setCurrentLesson(i)}
            className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              i === currentLesson
                ? `bg-gradient-to-r ${l.color} text-white shadow-lg`
                : allStepsComplete
                ? 'bg-green-900/50 text-green-400 border border-green-700/50'
                : 'bg-indigo-900/50 text-indigo-300 hover:bg-indigo-800/50'
            }`}
          >
            {allStepsComplete && <span className="mr-1">&#10003;</span>}
            {l.criterion}
          </button>
        );
      })}
    </div>
  );

  // Step indicator
  const StepIndicator = () => (
    <div className="flex items-center justify-center gap-2 mb-8">
      {(['learn', 'practice', 'apply', 'review'] as Step[]).map((step, i) => (
        <div key={step} className="flex items-center">
          <button
            onClick={() => setCurrentStep(step)}
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
              step === currentStep
                ? 'bg-white text-indigo-900 shadow-lg scale-110'
                : isStepComplete(step)
                ? 'bg-green-500 text-white'
                : 'bg-indigo-800/50 text-indigo-400'
            }`}
          >
            {isStepComplete(step) ? '&#10003;' : stepIcons[step]}
          </button>
          {i < 3 && (
            <div className={`w-8 h-1 mx-1 rounded ${
              isStepComplete(step) ? 'bg-green-500' : 'bg-indigo-800/50'
            }`} />
          )}
        </div>
      ))}
    </div>
  );

  // LEARN STEP
  const LearnStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className={`bg-gradient-to-r ${lesson.color} rounded-2xl p-6`}>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center text-3xl font-bold text-white">
            {lesson.criterion}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{lesson.fullName}</h2>
            <p className="text-white/80">{lesson.keyPoint}</p>
          </div>
        </div>
      </div>

      <div className="bg-indigo-900/30 rounded-xl p-6 border border-indigo-700/30">
        <h3 className="text-lg font-semibold text-white mb-4">What You Need to Know</h3>
        <p className="text-indigo-200 whitespace-pre-line leading-relaxed">{lesson.explanation}</p>
      </div>

      <div className="bg-indigo-900/30 rounded-xl overflow-hidden border border-indigo-700/30">
        <div className="p-4 border-b border-indigo-700/30">
          <h3 className="font-semibold text-white">{lesson.videoTitle}</h3>
        </div>
        <div className="aspect-video">
          <iframe
            src={`https://www.youtube.com/embed/${lesson.videoId}`}
            title={lesson.videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleNextStep}
          className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all shadow-lg"
        >
          Got it! Let's Practice &rarr;
        </button>
      </div>
    </motion.div>
  );

  // PRACTICE STEP (Proof Builder)
  const PracticeStep = () => {
    if (!proof) return null;
    const alreadyCompleted = completedProofs.includes(proof.id);

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div className="bg-indigo-900/30 rounded-xl p-6 border border-indigo-700/30">
          <h3 className="text-xl font-bold text-white mb-4">{proof.title} Proof</h3>

          {/* Diagram */}
          <div className="bg-indigo-950/50 rounded-lg p-4 mb-6">
            <svg viewBox="0 0 460 200" className="w-full max-w-md mx-auto">
              {proof.diagram.triangles.map((t, i) => (
                <g key={i}>
                  <polygon
                    points={t.points}
                    fill={`${t.color}33`}
                    stroke={t.color}
                    strokeWidth="2"
                  />
                  {t.labels.map((l, j) => (
                    <text
                      key={j}
                      x={l.x}
                      y={l.y}
                      fill={t.color}
                      fontSize="14"
                      fontWeight="bold"
                    >
                      {l.text}
                    </text>
                  ))}
                </g>
              ))}
            </svg>
          </div>

          {/* Given / Prove */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="bg-green-900/30 rounded-lg p-4 border border-green-700/30">
              <h4 className="text-green-400 font-semibold mb-2">Given:</h4>
              <ul className="text-indigo-200 text-sm space-y-1">
                {proof.given.map((g, i) => (
                  <li key={i}>&#8226; {g}</li>
                ))}
              </ul>
            </div>
            <div className="bg-purple-900/30 rounded-lg p-4 border border-purple-700/30">
              <h4 className="text-purple-400 font-semibold mb-2">Prove:</h4>
              <p className="text-indigo-200 text-sm">{proof.prove}</p>
            </div>
          </div>

          {/* Two-column proof */}
          <div className="bg-indigo-950/50 rounded-lg overflow-hidden">
            <div className="grid grid-cols-2 bg-indigo-800/50 text-white font-semibold text-sm">
              <div className="p-3 border-r border-indigo-700/50">Statement</div>
              <div className="p-3">Reason</div>
            </div>
            {proof.statements.map((statement, i) => (
              <div
                key={i}
                className={`grid grid-cols-2 border-t border-indigo-700/30 ${
                  showProofResult
                    ? selectedReasons[i] === proof.reasons[i]
                      ? 'bg-green-900/20'
                      : 'bg-red-900/20'
                    : ''
                }`}
              >
                <div className="p-3 text-indigo-200 text-sm border-r border-indigo-700/30">
                  {i + 1}. {statement}
                </div>
                <div className="p-3">
                  <select
                    value={selectedReasons[i] || ''}
                    onChange={(e) => handleSelectReason(i, e.target.value)}
                    disabled={alreadyCompleted}
                    className="w-full bg-indigo-800/50 text-white text-sm rounded-lg p-2 border border-indigo-600/50 focus:border-indigo-400 focus:outline-none"
                  >
                    <option value="">Select reason...</option>
                    {proof.reasonBank.map((reason, j) => (
                      <option key={j} value={reason}>{reason}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>

          {showProofResult && !isProofComplete && (
            <div className="mt-4 p-4 bg-red-900/30 rounded-lg border border-red-700/30">
              <p className="text-red-400">Some answers are incorrect. Try again!</p>
            </div>
          )}

          {(isProofComplete || alreadyCompleted) && (
            <div className="mt-4 p-4 bg-green-900/30 rounded-lg border border-green-700/30">
              <p className="text-green-400 font-semibold">Proof complete! Great job!</p>
            </div>
          )}
        </div>

        <div className="flex justify-between">
          <button
            onClick={handlePrevStep}
            className="px-6 py-3 bg-indigo-800/50 text-indigo-300 font-medium rounded-xl hover:bg-indigo-700/50 transition-all"
          >
            &larr; Back
          </button>
          <div className="flex gap-3">
            {!alreadyCompleted && !isProofComplete && (
              <button
                onClick={handleCheckProof}
                className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-500 transition-all"
              >
                Check Proof
              </button>
            )}
            {(isProofComplete || alreadyCompleted) && (
              <button
                onClick={handleNextStep}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all shadow-lg"
              >
                Apply It! &rarr;
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  // APPLY STEP (Problem)
  const ApplyStep = () => {
    if (!problem) return null;
    const alreadyCompleted = completedProblems.includes(problem.id);

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div className="bg-indigo-900/30 rounded-xl p-6 border border-indigo-700/30">
          <h3 className="text-xl font-bold text-white mb-4">Apply What You Learned</h3>

          <p className="text-indigo-200 mb-6">{problem.text}</p>

          <div
            className="bg-indigo-950/50 rounded-lg p-4 mb-6"
            dangerouslySetInnerHTML={{ __html: problem.diagram }}
          />

          <div className="flex items-center gap-4 mb-4">
            <input
              type="text"
              value={problemAnswer}
              onChange={(e) => setProblemAnswer(e.target.value)}
              disabled={alreadyCompleted || isProblemCorrect}
              placeholder="Your answer"
              className="flex-1 max-w-xs bg-indigo-800/50 text-white text-lg rounded-lg p-3 border border-indigo-600/50 focus:border-indigo-400 focus:outline-none"
            />
            {problem.unit && (
              <span className="text-indigo-300 text-lg">{problem.unit}</span>
            )}
          </div>

          <details className="mb-4">
            <summary className="cursor-pointer text-amber-400 hover:text-amber-300 transition-colors">
              Need a hint?
            </summary>
            <p className="mt-2 text-indigo-300 text-sm bg-amber-900/20 p-3 rounded-lg border border-amber-700/30">
              {problem.hint}
            </p>
          </details>

          {showProblemResult && !isProblemCorrect && !alreadyCompleted && (
            <div className="p-4 bg-red-900/30 rounded-lg border border-red-700/30">
              <p className="text-red-400">Not quite. Try again!</p>
            </div>
          )}

          {(isProblemCorrect || alreadyCompleted) && (
            <div className="p-4 bg-green-900/30 rounded-lg border border-green-700/30">
              <p className="text-green-400 font-semibold">Correct! The answer is {problem.answer}{problem.unit}.</p>
            </div>
          )}
        </div>

        <div className="flex justify-between">
          <button
            onClick={handlePrevStep}
            className="px-6 py-3 bg-indigo-800/50 text-indigo-300 font-medium rounded-xl hover:bg-indigo-700/50 transition-all"
          >
            &larr; Back
          </button>
          <div className="flex gap-3">
            {!alreadyCompleted && !isProblemCorrect && (
              <button
                onClick={handleCheckProblem}
                className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-500 transition-all"
              >
                Check Answer
              </button>
            )}
            {(isProblemCorrect || alreadyCompleted) && (
              <button
                onClick={handleNextStep}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all shadow-lg"
              >
                Review &rarr;
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  // REVIEW STEP
  const ReviewStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className={`bg-gradient-to-r ${lesson.color} rounded-2xl p-6`}>
        <h3 className="text-2xl font-bold text-white mb-2">
          {lesson.criterion} - Review Complete!
        </h3>
        <p className="text-white/80">Let's lock in what you learned.</p>
      </div>

      <div className="bg-indigo-900/30 rounded-xl p-6 border border-indigo-700/30">
        <h4 className="text-lg font-semibold text-white mb-4">Key Takeaway</h4>
        <div className="bg-amber-900/30 rounded-lg p-4 border border-amber-700/30">
          <p className="text-amber-200">{lesson.reviewTip}</p>
        </div>
      </div>

      <div className="bg-green-900/30 rounded-xl p-6 border border-green-700/30">
        <h4 className="text-green-400 font-semibold mb-3">What You Accomplished:</h4>
        <ul className="space-y-2">
          <li className="flex items-center gap-2 text-indigo-200">
            <span className="text-green-400">&#10003;</span>
            Learned the {lesson.criterion} criterion
          </li>
          <li className="flex items-center gap-2 text-indigo-200">
            <span className="text-green-400">&#10003;</span>
            Completed a two-column proof using {lesson.criterion}
          </li>
          <li className="flex items-center gap-2 text-indigo-200">
            <span className="text-green-400">&#10003;</span>
            Solved a real problem applying {lesson.criterion}
          </li>
        </ul>
      </div>

      <div className="flex justify-between">
        <button
          onClick={handlePrevStep}
          className="px-6 py-3 bg-indigo-800/50 text-indigo-300 font-medium rounded-xl hover:bg-indigo-700/50 transition-all"
        >
          &larr; Back
        </button>
        <button
          onClick={handleNextStep}
          className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-400 hover:to-emerald-500 transition-all shadow-lg"
        >
          {currentLesson < lessons.length - 1
            ? `Next: ${lessons[currentLesson + 1].criterion} →`
            : 'Real World Examples →'}
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
      {/* Lesson Selector */}
      <LessonSelector />

      {/* Current Step Label */}
      <div className="text-center mb-4">
        <div className="flex items-center justify-center gap-3 mb-1">
          <span className="text-indigo-400 text-sm font-medium">
            Lesson {currentLesson + 1} of {lessons.length}: {lesson.fullName}
          </span>
          <span className="px-2 py-0.5 bg-amber-900/50 text-amber-400 text-xs font-medium rounded-full border border-amber-700/50">
            ~65 min total
          </span>
        </div>
        <h2 className="text-xl font-bold text-white mt-1">
          Step {stepIcons[currentStep]}: {stepLabels[currentStep]}
        </h2>
      </div>

      {/* Step Indicator */}
      <StepIndicator />

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {currentStep === 'learn' && <LearnStep key="learn" />}
        {currentStep === 'practice' && <PracticeStep key="practice" />}
        {currentStep === 'apply' && <ApplyStep key="apply" />}
        {currentStep === 'review' && <ReviewStep key="review" />}
      </AnimatePresence>
    </div>
  );
}
