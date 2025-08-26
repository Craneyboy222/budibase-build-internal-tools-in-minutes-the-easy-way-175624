/* Color utilities */

/**
 * Converts a HEX color to RGB.
 * @param hex - The HEX color string.
 * @returns The RGB representation.
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

/**
 * Lightens a color by a given percentage.
 * @param color - The RGB color.
 * @param percent - The percentage to lighten the color.
 * @returns The lightened color.
 */
export function lightenColor(color: { r: number; g: number; b: number }, percent: number): { r: number; g: number; b: number } {
    const p = percent / 100;
    return {
        r: Math.min(255, color.r + (255 - color.r) * p),
        g: Math.min(255, color.g + (255 - color.g) * p),
        b: Math.min(255, color.b + (255 - color.b) * p)
    };
}