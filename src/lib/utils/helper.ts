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
