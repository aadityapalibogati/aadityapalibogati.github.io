/**
 * Client-side image optimisation so uploaded photos & QR codes never blow the
 * browser storage quota. Returns a compressed JPEG data-URL.
 */
export function optimizeImage(file, { maxWidth = 900, quality = 0.82 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No file selected.'));
    if (!file.type.startsWith('image/')) return reject(new Error('Please choose an image file.'));
    if (file.size > 12 * 1024 * 1024) return reject(new Error('Image must be under 12 MB.'));

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode that image.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        // QR codes benefit from a PNG round-trip; photos use JPEG.
        const isLikelyQr = file.name.toLowerCase().includes('qr');
        const type = isLikelyQr ? 'image/png' : 'image/jpeg';
        const out = canvas.toDataURL(type, isLikelyQr ? undefined : quality);
        resolve(out);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default optimizeImage;
