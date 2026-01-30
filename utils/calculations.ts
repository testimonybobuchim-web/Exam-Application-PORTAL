
export const calculateGrade = (total: number): string => {
  if (total >= 70) return 'A';
  if (total >= 60) return 'B';
  if (total >= 50) return 'C';
  if (total >= 45) return 'D';
  if (total >= 40) return 'E';
  return 'F';
};

export const calculateTotal = (ca1: number, ca2: number, exam: number): number => {
  return ca1 + ca2 + exam;
};

export const formatNumber = (num: number): string => {
  return num.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
};
