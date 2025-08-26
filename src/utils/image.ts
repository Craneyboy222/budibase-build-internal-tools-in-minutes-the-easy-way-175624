/* Image utilities */

/**
 * Resizes an image to the specified dimensions.
 * @param src - Source image URL.
 * @param width - Desired width.
 * @param height - Desired height.
 * @returns A promise that resolves to the resized image data URL.
 */
export async function resizeImage(src: string, width: number, height: number): Promise<string> {
    const img = new Image();
    img.src = src;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        return canvas.toDataURL();
    }
    throw new Error('Could not get canvas context');
}