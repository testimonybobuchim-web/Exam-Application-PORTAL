
export interface Student {
  id: string;
  serialNumber: string;
  name: string;
  subject: string;
  ca1: number; // Max 20
  ca2: number; // Max 20
  exam: number; // Max 60
  total: number;
  average: number;
  grade: string;
}

export interface ClassStats {
  classAverage: number;
  highestScore: number;
  lowestScore: number;
  passRate: number;
}
