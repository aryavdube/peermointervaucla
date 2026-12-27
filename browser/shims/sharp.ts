import { Buffer } from "buffer";

/** Re-encodes an image on a canvas, which also removes its metadata. */
export default function sharp(
  bytes: Uint8Array,
  options: { limitInputPixels: number },
) {
  let largest = 1600;
  let quality = 0.86;
  const isPng = bytes[0] === 0x89 && bytes[1] === 0x50;
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8;
  const image = {
    metadata: async () => ({
      format: isPng ? "png" : isJpeg ? "jpeg" : "unknown",
    }),
    rotate: () => image,
    flatten: () => image,
    resize(width: number) {
      largest = width;
      return image;
    },
    jpeg(settings: { quality: number }) {
      quality = settings.quality / 100;
      return image;
    },
    async toBuffer() {
      const picture = await createImageBitmap(
        new Blob([new Uint8Array(bytes)]),
        { imageOrientation: "from-image" },
      );
      if (picture.width * picture.height > options.limitInputPixels) {
        throw new Error("Too many pixels");
      }
      const scale = Math.min(
        1,
        largest / Math.max(picture.width, picture.height),
      );
      const canvas = new OffscreenCanvas(
        Math.round(picture.width * scale),
        Math.round(picture.height * scale),
      );
      const context = canvas.getContext("2d")!;
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(picture, 0, 0, canvas.width, canvas.height);
      const blob = await canvas.convertToBlob({ type: "image/jpeg", quality });
      return Buffer.from(await blob.arrayBuffer());
    },
  };
  return image;
}
