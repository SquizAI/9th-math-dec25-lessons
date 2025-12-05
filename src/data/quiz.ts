export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 0,
    question: 'Which congruence criterion requires RIGHT TRIANGULAR specifically?',
    options: ['SSS', 'SAS', 'ASA', 'HL'],
    correct: 3,
    explanation: 'HL (Hypotenuse-Leg) only works for right triangles. It requires a 90° angle, equal hypotenuses, and one equal leg.',
  },
  {
    id: 1,
    question: 'In SAS congruence, the angle must be:',
    options: ['Any angle in the triangle', 'The largest angle', 'Between the two sides (included)', 'Opposite the longest side'],
    correct: 2,
    explanation: 'The angle must be INCLUDED - meaning it\'s the angle formed by the two sides being compared.',
  },
  {
    id: 2,
    question: 'Which of these does NOT prove triangle congruence?',
    options: ['SSS', 'SAS', 'SSA', 'AAS'],
    correct: 2,
    explanation: 'SSA (Side-Side-Angle where angle is NOT included) does NOT prove congruence. This is the "ambiguous case."',
  },
  {
    id: 3,
    question: 'CPCTC stands for:',
    options: [
      'Congruent Parts Create Two Congruences',
      'Corresponding Parts of Congruent Triangles are Congruent',
      'Criteria Proving Congruent Triangle Cases',
      'Common Properties Create Triangle Congruence',
    ],
    correct: 1,
    explanation: 'CPCTC means once you prove triangles are congruent, ALL their corresponding parts (sides and angles) are also congruent.',
  },
  {
    id: 4,
    question: 'If two triangles have all three angles equal, they are:',
    options: ['Congruent', 'Similar (but not necessarily congruent)', 'Neither similar nor congruent', 'Always right triangles'],
    correct: 1,
    explanation: 'AAA proves SIMILARITY only. Triangles with equal angles have the same shape but can be different sizes.',
  },
  {
    id: 5,
    question: 'The Reflexive Property states that:',
    options: ['Opposite sides are equal', 'A segment is congruent to itself', 'Vertical angles are congruent', 'Base angles of isosceles triangles are equal'],
    correct: 1,
    explanation: 'Reflexive Property: Any segment or angle is congruent to itself. Used when triangles share a common side.',
  },
  {
    id: 6,
    question: 'To use HL congruence, you need:',
    options: ['Any two triangles', 'Right triangles with equal hypotenuse and one leg', 'Isosceles triangles', 'Equilateral triangles'],
    correct: 1,
    explanation: 'HL requires: (1) Both triangles are RIGHT triangles, (2) Hypotenuses are equal, (3) One pair of legs is equal.',
  },
  {
    id: 7,
    question: 'Why doesn\'t AAA prove congruence?',
    options: [
      'Angles don\'t matter for triangles',
      'Triangles with equal angles can have different sizes',
      'You always need at least two sides',
      'AAA is not a valid geometric principle',
    ],
    correct: 1,
    explanation: 'AAA only determines SHAPE, not SIZE. You can have triangles with identical angles but one scaled larger than the other.',
  },
  {
    id: 8,
    question: 'In a proof, what comes after proving triangles congruent to show specific parts are equal?',
    options: ['SSS', 'Given', 'CPCTC', 'Reflexive Property'],
    correct: 2,
    explanation: 'After proving congruence, use CPCTC to conclude that specific corresponding parts (sides or angles) are congruent.',
  },
  {
    id: 9,
    question: 'Which criterion can prove BOTH congruence AND similarity?',
    options: ['AA only', 'HL only', 'SSS', 'None - they are separate'],
    correct: 2,
    explanation: 'SSS and SAS can prove both. For congruence, sides are EQUAL. For similarity, sides are PROPORTIONAL.',
  },
];
