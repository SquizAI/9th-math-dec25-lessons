import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

interface Application {
  icon: string;
  title: string;
  location: string;
  description: string;
  criterion: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hint: string;
  followUp: string;
}

const applications: Application[] = [
  {
    icon: '🌉',
    title: 'Bridge Engineering',
    location: 'Tampa Bay, FL',
    description:
      'The Sunshine Skyway Bridge uses triangular trusses for stability. Engineers ensure each triangular section is congruent using SSS - measuring all three sides to guarantee structural integrity against hurricane-force winds.',
    criterion: 'SSS',
    question: 'Why do engineers use SSS to verify triangle congruence in bridge trusses?',
    options: [
      'Because measuring 3 sides is easier than measuring angles on steel beams',
      'Because SSS is the only way to prove congruence',
      'Because angles change with temperature',
    ],
    correctAnswer: 0,
    explanation: 'Measuring the three sides of steel beams is more practical and accurate than measuring angles in the field. Plus, if all three sides match, the triangles are guaranteed congruent!',
    hint: 'Think about what\'s easier to measure on a steel beam - the length of the beam, or the angle where beams meet?',
    followUp: 'SSS means measuring all 3 SIDES. Why would that be practical for steel construction?',
  },
  {
    icon: '🚀',
    title: 'Rocket Manufacturing',
    location: 'Cape Canaveral, FL',
    description:
      'SpaceX uses precise congruence measurements for rocket components. Triangular support brackets must be identical - they use SAS congruence, measuring two sides and the included angle for quality control.',
    criterion: 'SAS',
    question: 'In SAS congruence, why must the angle be "included" (between the two sides)?',
    options: [
      'It makes the math easier',
      'A different angle position could create a different triangle shape',
      'Included angles are always 90 degrees',
    ],
    correctAnswer: 1,
    explanation: 'If the angle is NOT between the two known sides, you could create multiple different triangles with those measurements. The included angle "locks in" the exact triangle shape.',
    hint: 'Try drawing two lines of the same length from a point. Can you create different triangles depending on where the angle is?',
    followUp: 'The "S" in SAS stands for Side. The "A" stands for Angle. Where is that angle located relative to the sides?',
  },
  {
    icon: '🗺️',
    title: 'Land Surveying',
    location: 'Everglades, FL',
    description:
      'FDOT surveyors use triangulation to map the Everglades. By creating congruent triangles with known measurements, they can calculate distances across impassable terrain without direct measurement.',
    criterion: 'ASA',
    question: 'How does ASA help surveyors measure distances they can\'t walk across?',
    options: [
      'The angles point to where they need to go',
      'Knowing 2 angles and the included side lets them calculate the other sides',
      'ASA only works for small triangles',
    ],
    correctAnswer: 1,
    explanation: 'With ASA, surveyors measure two angles from points they CAN reach, plus the distance between those points. Then they calculate the distances they CANNOT directly measure using triangle properties!',
    hint: 'If you know two angles of a triangle, what else can you figure out? (Remember: angles in a triangle sum to 180°)',
    followUp: 'Surveyors stand at two points and measure angles to a target. What information does that give them about the triangle?',
  },
  {
    icon: '🏗️',
    title: 'Roof Construction',
    location: 'Statewide, FL',
    description:
      'Florida homes use triangular roof trusses to withstand storms. Builders use HL congruence - ensuring right triangles with matching hypotenuse and leg create identical, stable support structures.',
    criterion: 'HL',
    question: 'What makes HL congruence special compared to other criteria?',
    options: [
      'It works for all triangles',
      'It only works for right triangles',
      'It requires measuring all sides',
    ],
    correctAnswer: 1,
    explanation: 'HL (Hypotenuse-Leg) ONLY works for right triangles! The right angle is already known, so you just need the hypotenuse and one leg. The Pythagorean theorem handles the third side.',
    hint: 'What does the "H" in HL stand for? What type of triangle has a hypotenuse?',
    followUp: 'A hypotenuse is the longest side of a specific type of triangle. What type?',
  },
  {
    icon: '✈️',
    title: 'Aviation Navigation',
    location: 'Miami, FL',
    description:
      'Miami International Airport uses triangulation for precise aircraft positioning. Similar triangles help calculate distances and angles for safe landing approaches.',
    criterion: 'AA Similarity',
    question: 'What\'s the difference between similar and congruent triangles?',
    options: [
      'Similar triangles have equal angles but may differ in size',
      'Similar triangles must be the same size',
      'Similar and congruent mean the same thing',
    ],
    correctAnswer: 0,
    explanation: 'Similar triangles have the same SHAPE (equal angles) but can be different SIZES. Congruent triangles are identical in both shape AND size. AA proves similarity, not congruence!',
    hint: 'Think about a photo and an enlarged copy of that photo. Are they the same shape? The same size?',
    followUp: 'If two triangles have the same angles but one is bigger, are they congruent or similar?',
  },
  {
    icon: '🎨',
    title: 'Art Deco Architecture',
    location: 'Miami Beach, FL',
    description:
      'Miami Beach\'s Art Deco buildings feature geometric patterns using congruent triangles. Architects use ASA congruence to ensure decorative elements are perfectly symmetrical.',
    criterion: 'ASA',
    question: 'If an architect knows two angles of a triangle, what else do they automatically know?',
    options: [
      'Nothing else',
      'The third angle (since all angles sum to 180°)',
      'All the side lengths',
    ],
    correctAnswer: 1,
    explanation: 'Triangle angles always sum to 180°! So if you know two angles, you can calculate the third: Third angle = 180° - first angle - second angle. This is why ASA and AAS both work!',
    hint: 'All three angles in ANY triangle add up to what number?',
    followUp: 'If angle A = 60° and angle B = 80°, what must angle C equal?',
  },
];

export default function RealWorld() {
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(applications.length).fill(null));
  const [attempts, setAttempts] = useState<number[]>(new Array(applications.length).fill(0));
  const [showHint, setShowHint] = useState<boolean[]>(new Array(applications.length).fill(false));
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const handleAnswer = (appIndex: number, answerIndex: number) => {
    const app = applications[appIndex];
    const isCorrect = answerIndex === app.correctAnswer;

    const newAttempts = [...attempts];
    newAttempts[appIndex] = newAttempts[appIndex] + 1;
    setAttempts(newAttempts);

    if (isCorrect) {
      const newAnswers = [...answers];
      newAnswers[appIndex] = answerIndex;
      setAnswers(newAnswers);
    } else {
      // Show hint after wrong answer
      const newShowHint = [...showHint];
      newShowHint[appIndex] = true;
      setShowHint(newShowHint);
    }
  };

  const correctCount = answers.filter(a => a !== null).length;
  const totalAttempts = attempts.reduce((a, b) => a + b, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Real-World Applications
          </h1>
          <p className="text-xl text-indigo-300 mb-4">
            See how triangle congruence is used in Florida industries
          </p>
          <p className="text-indigo-400">
            Answer each question correctly to unlock the explanation
          </p>
        </div>

        {/* Progress indicator */}
        <div className="mb-8 bg-indigo-900/30 rounded-xl p-4 border border-indigo-700/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-indigo-300">Your Progress</span>
            <span className="text-white font-bold">{correctCount}/{applications.length} Mastered</span>
          </div>
          <div className="h-3 bg-indigo-900 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
              initial={{ width: 0 }}
              animate={{ width: `${(correctCount / applications.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Applications with Questions */}
        <div className="space-y-6 mb-8">
          {applications.map((app, i) => {
            const isCorrect = answers[i] !== null;
            const attemptCount = attempts[i];
            const hasHint = showHint[i];

            return (
              <motion.div
                key={app.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-indigo-900/30 rounded-2xl overflow-hidden border transition-all ${
                  isCorrect
                    ? 'border-green-500/50'
                    : 'border-indigo-700/30'
                }`}
              >
                {/* Header - always visible */}
                <button
                  onClick={() => setExpandedCard(expandedCard === i ? null : i)}
                  className="w-full flex items-center gap-4 p-4 text-left hover:bg-indigo-800/30 transition-colors"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {app.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-bold text-white">{app.title}</h3>
                      <span className="px-2 py-0.5 bg-indigo-600 text-xs font-semibold text-white rounded">
                        {app.criterion}
                      </span>
                      {isCorrect && (
                        <span className="px-2 py-0.5 text-xs font-semibold rounded bg-green-600 text-white">
                          ✓ Mastered
                        </span>
                      )}
                      {!isCorrect && attemptCount > 0 && (
                        <span className="px-2 py-0.5 text-xs font-semibold rounded bg-amber-600 text-white">
                          {attemptCount} {attemptCount === 1 ? 'attempt' : 'attempts'}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-indigo-400">{app.location}</p>
                  </div>
                  <div className="text-indigo-400 text-xl">
                    {expandedCard === i ? '▲' : '▼'}
                  </div>
                </button>

                {/* Expanded content */}
                <AnimatePresence>
                  {expandedCard === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 space-y-4">
                        {/* Description */}
                        <p className="text-indigo-200 text-sm bg-indigo-950/50 rounded-lg p-4">
                          {app.description}
                        </p>

                        {/* Question */}
                        <div className="bg-indigo-950/50 rounded-xl p-4">
                          <p className="text-white font-semibold mb-4">
                            {app.question}
                          </p>

                          {!isCorrect ? (
                            <>
                              <div className="space-y-2">
                                {app.options.map((option, j) => (
                                  <button
                                    key={j}
                                    onClick={() => handleAnswer(i, j)}
                                    className="w-full text-left px-4 py-3 rounded-lg border-2 transition-all text-sm border-indigo-700/30 text-indigo-300 hover:border-indigo-500 hover:bg-indigo-800/30"
                                  >
                                    {String.fromCharCode(65 + j)}. {option}
                                  </button>
                                ))}
                              </div>

                              {/* Wrong answer feedback - NO correct answer shown */}
                              {attemptCount > 0 && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="mt-4 p-4 rounded-lg bg-amber-900/30 border border-amber-700/50"
                                >
                                  <p className="text-amber-300 font-medium mb-2">
                                    Not quite! Think again...
                                  </p>
                                  {hasHint && (
                                    <div className="mt-2 p-3 bg-amber-950/50 rounded-lg">
                                      <p className="text-amber-200 text-sm">
                                        <strong>Hint:</strong> {app.hint}
                                      </p>
                                    </div>
                                  )}
                                  {attemptCount >= 2 && (
                                    <div className="mt-2 p-3 bg-purple-950/50 rounded-lg">
                                      <p className="text-purple-200 text-sm">
                                        <strong>Think about this:</strong> {app.followUp}
                                      </p>
                                    </div>
                                  )}
                                </motion.div>
                              )}
                            </>
                          ) : (
                            /* Correct answer - show explanation */
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="space-y-3"
                            >
                              <div className="p-4 rounded-lg bg-green-900/30 border border-green-500/50">
                                <p className="text-green-300 font-medium mb-1">
                                  ✓ Correct!
                                </p>
                                <p className="text-green-200 text-sm">
                                  {app.explanation}
                                </p>
                              </div>
                              <div className="text-center text-indigo-400 text-sm">
                                {attemptCount === 1
                                  ? '🎯 First try!'
                                  : `Solved in ${attemptCount} attempts`}
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Completion message */}
        {correctCount === applications.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-2xl p-8 border border-green-700/30 text-center"
          >
            <h2 className="text-2xl font-bold text-white mb-2">
              🎉 All Applications Mastered!
            </h2>
            <p className="text-indigo-200 mb-2">
              You completed all {applications.length} real-world applications.
            </p>
            <p className="text-indigo-400 mb-6 text-sm">
              Total attempts: {totalAttempts} |
              First-try correct: {attempts.filter(a => a === 1).length}/{applications.length}
            </p>
            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg"
            >
              Take the Final Quiz
              <span>→</span>
            </Link>
          </motion.div>
        )}

        {/* CTA if not all completed */}
        {correctCount < applications.length && (
          <div className="text-center text-indigo-400">
            <p>Click each card to expand and answer the question</p>
            <p className="text-sm mt-1 text-indigo-500">
              You must answer correctly to see the explanation - no shortcuts!
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
