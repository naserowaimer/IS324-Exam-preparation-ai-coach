export enum QuestionType {
  MCQ = 'MCQ',
  OPEN_ENDED = 'OPEN_ENDED',
  CODE_ANALYSIS = 'CODE_ANALYSIS'
}

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[]; // For MCQ
  correctOptionIndex?: number; // For MCQ auto-check
  lectureRef: string; // E.g., "Lecture 4"
}

export interface Feedback {
  isCorrect: boolean;
  explanation: string;
  slideReference: string;
}

export interface ExamState {
  status: 'idle' | 'loading' | 'active' | 'finished';
  questions: Question[];
  currentQuestionIndex: number;
  answers: Record<string, string | number>; // questionId -> answer
  feedbacks: Record<string, Feedback>; // questionId -> feedback
  startTime: number;
  elapsedTime: number; // in seconds
}

export const STORAGE_KEY = 'is324_exam_state_v1';