import type { FrameTheme } from "./frameThemes";
import { paintStickers } from "./stickers";

export const frameSize = { width: 1200, height: 1130 };
export const photoArea = { x: 65, y: 128, width: 1070, height: 856 };

function loadArtwork(source: string) {
  const image = new Image();
  image.src = source;
  return image.decode().then(
    () => image,
    () => null,
  );
}

export function loadFrameArt() {
  return Promise.all([
    loadArtwork("/assets/mascots/momo-bear.svg"),
    loadArtwork("/assets/mascots/pipi-star.svg"),
    loadArtwork("/assets/mascots/bubu-bunny.svg"),
    loadArtwork("/assets/mascots/mochi-cat.svg"),
    loadArtwork("/assets/logos/fptu2.png"),
  ]);
}

export type FrameArt = Awaited<ReturnType<typeof loadFrameArt>>;

export function paintFrame(canvas: HTMLCanvasElement, theme: FrameTheme, [momo, pipi, bubu, mochi, universityLogo]: FrameArt) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !universityLogo) throw new Error("Frame artwork unavailable");

  const { width, height } = frameSize;
  const { x, y, width: photoWidth, height: photoHeight } = photoArea;
  const stitchInset = 16;
  ctx.clearRect(0, 0, width, height);
  const paperEdge = new Path2D();
  paperEdge.roundRect(1, 1, width - 2, height - 2, theme.outerRadius);
  ctx.save();
  ctx.clip(paperEdge);

  const paper = ctx.createLinearGradient(0, height * 0.1, width, height);
  paper.addColorStop(0, theme.paper[0]);
  paper.addColorStop(0.55, theme.paper[1]);
  paper.addColorStop(1, theme.paper[2]);
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = theme.edge;
  ctx.lineWidth = 5;
  ctx.stroke(paperEdge);
  ctx.strokeStyle = "#fffdf4";
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 9]);
  ctx.beginPath();
  ctx.roundRect(stitchInset, stitchInset, width - 2 * stitchInset, height - 2 * stitchInset, Math.max(0, theme.outerRadius - stitchInset));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.roundRect(x, y, photoWidth, photoHeight, theme.photoRadius);
  ctx.save();
  ctx.clip();
  ctx.clearRect(x, y, photoWidth, photoHeight);
  ctx.restore();
  ctx.strokeStyle = "#fffdf6";
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.strokeStyle = theme.edge;
  ctx.lineWidth = 2;
  ctx.stroke();

  paintStickers(ctx, theme.stickers);
  ctx.shadowColor = "#fffdf8";
  ctx.shadowBlur = 12;
  if (bubu) ctx.drawImage(bubu, 985, 36, 170, 154);
  if (momo) ctx.drawImage(momo, 24, 885, 197, 179);
  if (pipi) ctx.drawImage(pipi, 1016, 884, 160, 145);
  if (mochi) ctx.drawImage(mochi, 1037, 970, 136, 123);
  ctx.shadowColor = "transparent";

  const logoWidth = Math.min(304, (112 * universityLogo.naturalWidth) / universityLogo.naturalHeight);
  const logoHeight =
    (logoWidth * universityLogo.naturalHeight) / universityLogo.naturalWidth;
  const logoX = (width - logoWidth) / 2;
  const logoCenterY = 67;
  ctx.drawImage(
    universityLogo,
    logoX,
    logoCenterY - logoHeight / 2,
    logoWidth,
    logoHeight,
  );
  ctx.restore();
}

export function capturePhoto(video: HTMLVideoElement, mirrored: boolean) {
  const canvas = document.createElement("canvas");
  const { width, height } = photoArea;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx || !video.videoWidth || !video.videoHeight)
    throw new Error("Camera image unavailable");

  const scale = Math.max(width / video.videoWidth, height / video.videoHeight);
  const cropWidth = width / scale;
  const cropHeight = height / scale;
  if (mirrored) {
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(
    video,
    (video.videoWidth - cropWidth) / 2,
    (video.videoHeight - cropHeight) / 2,
    cropWidth,
    cropHeight,
    0,
    0,
    width,
    height,
  );
  return canvas;
}

export function composeFramedPhoto(photo: HTMLCanvasElement, frame: HTMLCanvasElement) {
  const canvas = document.createElement("canvas");
  canvas.width = frame.width;
  canvas.height = frame.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.drawImage(photo, photoArea.x, photoArea.y);
  ctx.drawImage(frame, 0, 0);
  return canvas.toDataURL("image/png");
}
