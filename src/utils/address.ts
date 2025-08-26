/* Address utilities */

/**
 * Formats an address object into a single line string.
 * @param address - The address object.
 * @returns The formatted address string.
 */
export function formatAddress(address: { street: string; city: string; state: string; zip: string }): string {
    return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}

/**
 * Validates a US ZIP code.
 * @param zip - The ZIP code to validate.
 * @returns True if valid, false otherwise.
 */
export function isValidZip(zip: string): boolean {
    const zipRegex = /^\d{5}(-\d{4})?$/;
    return zipRegex.test(zip);
}