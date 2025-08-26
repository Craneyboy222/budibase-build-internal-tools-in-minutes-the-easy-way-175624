/* Phone utilities */

/**
 * Formats a phone number to (XXX) XXX-XXXX.
 * @param phoneNumber - The phone number to format.
 * @returns The formatted phone number.
 */
export function formatPhoneNumber(phoneNumber: string): string {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    return match ? `(${match[1]}) ${match[2]}-${match[3]}` : phoneNumber;
}

/**
 * Validates a phone number.
 * @param phoneNumber - The phone number to validate.
 * @returns True if valid, false otherwise.
 */
export function isValidPhoneNumber(phoneNumber: string): boolean {
    const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
    return phoneRegex.test(formatPhoneNumber(phoneNumber));
}