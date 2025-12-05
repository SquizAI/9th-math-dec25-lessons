import { proofs } from './proofs';
import { problems } from './problems';

export interface LessonStep {
  type: 'learn' | 'practice' | 'apply' | 'review';
  title: string;
  description: string;
}

export interface Lesson {
  id: number;
  criterion: string;
  fullName: string;
  color: string;
  icon: string;
  keyPoint: string;
  explanation: string;
  videoId: string;
  videoTitle: string;
  proofId: number;
  problemId: number;
  reviewTip: string;
}

export const lessons: Lesson[] = [
  {
    id: 0,
    criterion: 'SAS',
    fullName: 'Side-Angle-Side',
    color: 'from-blue-500 to-indigo-600',
    icon: '1',
    keyPoint: '2 sides + the angle BETWEEN them',
    explanation: `SAS (Side-Angle-Side) proves triangles congruent when you know:
• Two pairs of corresponding sides are equal
• The INCLUDED angle (the angle between those sides) is equal

The angle MUST be between the two sides - that's what makes it work!`,
    videoId: 'RjB8pN8nKec',
    videoTitle: 'Two-Column Proofs: SSS, SAS, ASA, AAS, HL',
    proofId: 0,
    problemId: 0,
    reviewTip: 'Remember: The angle must be BETWEEN the two sides. Side-Angle-Side = the angle is sandwiched!',
  },
  {
    id: 1,
    criterion: 'ASA',
    fullName: 'Angle-Side-Angle',
    color: 'from-purple-500 to-violet-600',
    icon: '2',
    keyPoint: '2 angles + the side BETWEEN them',
    explanation: `ASA (Angle-Side-Angle) proves triangles congruent when you know:
• Two pairs of corresponding angles are equal
• The INCLUDED side (the side between those angles) is equal

Think of it like a sandwich - the side is the meat between two angle "bread slices"!`,
    videoId: 'vGuiy7NnJlM',
    videoTitle: 'All Five Congruence Theorems Explained',
    proofId: 1,
    problemId: 2,
    reviewTip: 'ASA is like a sandwich: Angle-Side-Angle. The side connects the two angles!',
  },
  {
    id: 2,
    criterion: 'HL',
    fullName: 'Hypotenuse-Leg',
    color: 'from-orange-500 to-amber-600',
    icon: '3',
    keyPoint: 'RIGHT triangles only: hypotenuse + one leg',
    explanation: `HL (Hypotenuse-Leg) is a SPECIAL shortcut for RIGHT TRIANGLES ONLY:
• Both triangles must have a right angle (90°)
• The hypotenuses (longest side, opposite the right angle) are equal
• One pair of legs are equal

Why does it work? The Pythagorean theorem lets you find the third side!`,
    videoId: '8poW-IcyU48',
    videoTitle: 'Hypotenuse-Leg (HL) Theorem',
    proofId: 2,
    problemId: 1,
    reviewTip: 'HL is ONLY for right triangles! If you don\'t see a right angle, you can\'t use HL.',
  },
  {
    id: 3,
    criterion: 'Reflexive',
    fullName: 'Reflexive Property + SAS',
    color: 'from-green-500 to-emerald-600',
    icon: '4',
    keyPoint: 'A side equals itself when triangles share it',
    explanation: `The Reflexive Property says: Any segment equals itself (BD = BD).

This is super useful when triangles SHARE a side! If two triangles share a side:
• That shared side is automatically equal to itself
• Combined with SAS or SSS, you can prove congruence

Look for overlapping triangles - they probably share a side!`,
    videoId: 'tTTtSueRnu0',
    videoTitle: 'Complete Lesson with Practice',
    proofId: 3,
    problemId: 4,
    reviewTip: 'When triangles overlap or share a side, use the Reflexive Property: "BD ≅ BD"',
  },
  {
    id: 4,
    criterion: 'AAS',
    fullName: 'Angle-Angle-Side',
    color: 'from-pink-500 to-rose-600',
    icon: '5',
    keyPoint: '2 angles + a side NOT between them',
    explanation: `AAS (Angle-Angle-Side) proves triangles congruent when you know:
• Two pairs of corresponding angles are equal
• One pair of NON-included sides are equal (the side is NOT between the angles)

AAS works because if two angles are equal, the third angle must also be equal (angles sum to 180°).`,
    videoId: 'vGuiy7NnJlM',
    videoTitle: 'All Five Congruence Theorems Explained',
    proofId: 4,
    problemId: 3,
    reviewTip: 'AAS vs ASA: In AAS, the side is NOT between the two angles. In ASA, the side IS between them.',
  },
];

export function getProofForLesson(lessonId: number) {
  const lesson = lessons.find(l => l.id === lessonId);
  if (!lesson) return null;
  return proofs.find(p => p.id === lesson.proofId) || null;
}

export function getProblemForLesson(lessonId: number) {
  const lesson = lessons.find(l => l.id === lessonId);
  if (!lesson) return null;
  return problems.find(p => p.id === lesson.problemId) || null;
}
