export function isString(value: any): boolean {
  return typeof value === 'string' || value instanceof String;
}

export function truncateString(str: string, num: number): string {
  if (str.length <= num) return str;
  return str.slice(0, num) + '...';
}

export function reverseString(str: string): string {
  return str.split('').reverse().join('');
}
