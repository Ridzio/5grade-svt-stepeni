export type ProblemCategory = 'motion' | 'arithmetic' | 'formulas';

export interface MotionState {
  v: number;
  t: number;
  s: number;
}

export interface ArithmeticProblem {
  expression: string;
  answer: number;
}
