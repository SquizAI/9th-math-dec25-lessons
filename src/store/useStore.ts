import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProgressState {
  completedProofs: number[];
  completedProblems: number[];
  completedLessonSteps: string[]; // Format: "lessonId-step" e.g., "0-learn", "0-practice"
  currentLesson: number;
  quizScore: number | null;
  quizCompleted: boolean;

  completeProof: (id: number) => void;
  completeProblem: (id: number) => void;
  completeLessonStep: (lessonId: number, step: string) => void;
  setCurrentLesson: (lessonId: number) => void;
  setQuizScore: (score: number) => void;
  resetProgress: () => void;
  getProgress: () => number;
  getLessonProgress: () => { completed: number; total: number };
}

export const useStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      completedProofs: [],
      completedProblems: [],
      completedLessonSteps: [],
      currentLesson: 0,
      quizScore: null,
      quizCompleted: false,

      completeProof: (id) =>
        set((state) => ({
          completedProofs: state.completedProofs.includes(id)
            ? state.completedProofs
            : [...state.completedProofs, id],
        })),

      completeProblem: (id) =>
        set((state) => ({
          completedProblems: state.completedProblems.includes(id)
            ? state.completedProblems
            : [...state.completedProblems, id],
        })),

      completeLessonStep: (lessonId, step) =>
        set((state) => {
          const stepKey = `${lessonId}-${step}`;
          return {
            completedLessonSteps: state.completedLessonSteps.includes(stepKey)
              ? state.completedLessonSteps
              : [...state.completedLessonSteps, stepKey],
          };
        }),

      setCurrentLesson: (lessonId) =>
        set({ currentLesson: lessonId }),

      setQuizScore: (score) =>
        set({ quizScore: score, quizCompleted: true }),

      resetProgress: () =>
        set({
          completedProofs: [],
          completedProblems: [],
          completedLessonSteps: [],
          currentLesson: 0,
          quizScore: null,
          quizCompleted: false,
        }),

      getProgress: () => {
        const state = get();
        // 5 lessons × 4 steps = 20 total lesson steps (70%)
        // Quiz = 30%
        const lessonStepProgress = (state.completedLessonSteps.length / 20) * 70;
        const quizProgress = state.quizCompleted ? 30 : 0;
        return Math.round(lessonStepProgress + quizProgress);
      },

      getLessonProgress: () => {
        const state = get();
        // Count fully completed lessons (all 4 steps done)
        let completed = 0;
        for (let i = 0; i < 5; i++) {
          const steps = ['learn', 'practice', 'apply', 'review'];
          const allDone = steps.every(s => state.completedLessonSteps.includes(`${i}-${s}`));
          if (allDone) completed++;
        }
        return { completed, total: 5 };
      },
    }),
    {
      name: 'triangle-congruence-progress',
    }
  )
);
