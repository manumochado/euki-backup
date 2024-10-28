export const dateExtract = (obj: { [key: string]: any }): string | null => {
  if (typeof obj === 'object' && obj !== null && !Array.isArray(obj)) {
    for (const value of Object.values(obj)) {
      if (typeof value === 'string' && !isNaN(Date.parse(value))) {
        const date = new Date(value);
        return date.toISOString().split('T')[0];
      }
    }
  }
  return null;
};

export const customRound = (input: string | number): number => {
  const num = typeof input === 'string' ? parseFloat(input) : input;
  if (isNaN(num)) {
    throw new Error('Invalid input: not a number');
  }

  const integerPart = Math.floor(num);
  const decimalPart = num - integerPart;

  return decimalPart < 0.5 ? Math.floor(num) : Math.ceil(num);
};
