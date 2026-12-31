/**
 * Normalizes Pakistani mobile numbers into standard 11-digit format (03XXXXXXXXX).
 * Accepts: 03001234567, 0300-1234567, +923001234567, 923001234567, 3001234567
 */
export function normalizePakistanPhone(input: string): string {
  const digits = input.replace(/\D/g, '');

  if (digits.startsWith('92') && digits.length === 12) {
    return '0' + digits.slice(2);
  }
  if (digits.startsWith('3') && digits.length === 10) {
    return '0' + digits;
  }
  return digits;
}

export function isValidPakistanPhone(input: string): boolean {
  const normalized = normalizePakistanPhone(input);
  return /^03\d{9}$/.test(normalized);
}
