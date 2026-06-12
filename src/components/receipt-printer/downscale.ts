/* ============================================
   RECEIPT PRINTER — client-side photo downscale
   --------------------------------------------
   Photos are resized in the browser before they
   ever leave the device, so the render payload
   stays small (Upstash 1MB cap) and full-res
   client photos are never uploaded anywhere.
   ============================================ */

const MAX_DIMENSION = 800;
const JPEG_QUALITY = 0.82;

export type DownscaledPhoto = {
  dataUrl: string;
  /** Natural orientation — drives the story-format stacked photo layout. */
  landscape: boolean;
};

export async function downscalePhoto(
  file: File,
  maxDimension: number = MAX_DIMENSION
): Promise<DownscaledPhoto> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () =>
        reject(new Error("That image couldn't be read — try a JPG or PNG."));
      img.src = url;
    });

    const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Couldn't process the image in this browser.");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    return {
      dataUrl: canvas.toDataURL("image/jpeg", JPEG_QUALITY),
      landscape: img.width > img.height,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}
