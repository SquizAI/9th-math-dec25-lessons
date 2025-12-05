import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const videos = [
  {
    id: 'RjB8pN8nKec',
    title: 'Two-Column Proofs: SSS, SAS, ASA, AAS, HL',
    description: 'Step-by-step walkthrough of writing complete proofs',
  },
  {
    id: '8poW-IcyU48',
    title: 'Hypotenuse-Leg (HL) Theorem',
    description: 'Special case for right triangles - Khan Academy',
  },
  {
    id: 'vGuiy7NnJlM',
    title: 'All Five Congruence Theorems Explained',
    description: 'Comprehensive overview with examples',
  },
  {
    id: 'tTTtSueRnu0',
    title: 'Complete Lesson with Practice',
    description: 'Full geometry lesson with worked examples',
  },
];

const criteria = [
  { name: 'SSS', full: 'Side-Side-Side', desc: '3 pairs of equal sides', color: 'from-green-500 to-emerald-600' },
  { name: 'SAS', full: 'Side-Angle-Side', desc: '2 sides + included angle', color: 'from-blue-500 to-indigo-600' },
  { name: 'ASA', full: 'Angle-Side-Angle', desc: '2 angles + included side', color: 'from-purple-500 to-violet-600' },
  { name: 'AAS', full: 'Angle-Angle-Side', desc: '2 angles + non-included side', color: 'from-pink-500 to-rose-600' },
  { name: 'HL', full: 'Hypotenuse-Leg', desc: 'Right triangles only', color: 'from-orange-500 to-amber-600' },
];

export default function Learn() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Triangle Congruence & Similarity
        </h1>
        <p className="text-xl text-indigo-300 mb-6">
          Part 3: Constructing Proofs & Solving Problems
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <span className="px-4 py-2 bg-indigo-900/50 rounded-full text-sm text-indigo-300 border border-indigo-700/50">
            📋 FL Standard MA.912.GR.1.2
          </span>
          <span className="px-4 py-2 bg-green-900/50 rounded-full text-sm text-green-300 border border-green-700/50">
            ✓ CPALMS Aligned
          </span>
        </div>
      </motion.div>

      {/* Learning Objectives */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-2xl p-6 mb-10 border border-indigo-700/30"
      >
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>🎯</span> Learning Objectives
        </h2>
        <ul className="grid md:grid-cols-2 gap-3">
          {[
            'Prove triangle congruence using Hypotenuse-Leg (HL) for right triangles',
            'Determine which congruence or similarity criterion is appropriate',
            'Construct complete proofs using all congruence and similarity criteria',
            'Solve problems involving congruent and similar triangles',
          ].map((obj, i) => (
            <li key={i} className="flex items-start gap-3 text-indigo-200">
              <span className="text-green-400 mt-1">✓</span>
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Criteria Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-12"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Quick Reference: Congruence Criteria</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {criteria.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ scale: 1.05, y: -4 }}
              className={`bg-gradient-to-br ${c.color} rounded-xl p-4 text-center cursor-pointer shadow-lg`}
            >
              <h3 className="text-2xl font-bold text-white mb-1">{c.name}</h3>
              <p className="text-white/90 text-xs font-medium mb-1">{c.full}</p>
              <p className="text-white/70 text-xs">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Video Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-12"
      >
        <h2 className="text-2xl font-bold text-white mb-6">📺 Video Lessons</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="bg-indigo-900/30 rounded-xl overflow-hidden border border-indigo-700/30 hover:border-indigo-500/50 transition-all"
            >
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white mb-1">{video.title}</h3>
                <p className="text-sm text-indigo-300">{video.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Key Concepts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-6 mb-10 border border-green-700/30"
      >
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>💡</span> Key Concepts
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-green-400 mb-2">Congruence vs. Similarity</h3>
            <p className="text-indigo-200 text-sm">
              <strong>Congruent</strong> triangles are identical in size AND shape.
              <br />
              <strong>Similar</strong> triangles have the same shape but can be different sizes.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-green-400 mb-2">CPCTC</h3>
            <p className="text-indigo-200 text-sm">
              <strong>Corresponding Parts of Congruent Triangles are Congruent</strong>
              <br />
              Once you prove triangles congruent, ALL corresponding parts are equal.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-green-400 mb-2">HL is Special</h3>
            <p className="text-indigo-200 text-sm">
              HL only works for <strong>RIGHT triangles</strong>. It's actually a special case of SSS
              (Pythagorean theorem lets you find the third side).
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-green-400 mb-2">SSA Doesn't Work!</h3>
            <p className="text-indigo-200 text-sm">
              Side-Side-Angle (non-included) does NOT prove congruence.
              This is the "ambiguous case" - multiple triangles are possible.
            </p>
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center"
      >
        <Link
          to="/proofs"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-1"
        >
          Start Building Proofs
          <span>→</span>
        </Link>
      </motion.div>
    </div>
  );
}
