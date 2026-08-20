export interface Course {
  code: string;
  name: string;
  credits: number;
  category: string;
  grade?: string;
  isElective?: boolean;
  electiveType?: string;
}

export interface SemesterData {
  [semester: number]: Course[];
}

export type Grade = 'O' | 'A+' | 'A' | 'B+' | 'B' | 'C' | 'U' | '';

export const GRADE_POINTS: Record<string, number> = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'U': 0
};
