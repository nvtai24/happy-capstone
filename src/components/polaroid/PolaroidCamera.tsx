import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, Download, Images, RotateCcw, SwitchCamera, X } from "lucide-react";
import { TheaterArt } from "../illustrations/TheaterArt";
import { frameThemes } from "./frameThemes";
import {
  capturePhoto,
  composeFramedPhoto,
  frameSize,
  loadFrameArt,
  paintFrame,
  photoArea,
} from "./photoFrame";
import type { FrameArt } from "./photoFrame";
import "./polaroid.css";

type Facing = "user" | "environment";
type CameraState = "loading" | "ready" | "error";

const viewfinder = {
  left: `${(100 * photoArea.x) / frameSize.width}%`,
  top: `${(100 * photoArea.y) / frameSize.height}%`,
  width: `${(100 * photoArea.width) / frameSize.width}%`,
  height: `${(100 * photoArea.height) / frameSize.height}%`,
};

function cameraError(error: unknown) {
  switch ((error as DOMException | undefined)?.name) {
    case "NotAllowedError":
      return "Hãy cho phép trang dùng camera trong cài đặt trình duyệt rồi thử lại.";
    case "NotFoundError":
      return "Không tìm thấy camera trên thiết bị này.";
    case "NotReadableError":
      return "Camera đang bận hoặc không thể khởi động. Cậu thử đóng ứng dụng đang dùng camera nhé.";
    default:
      return "Chưa mở được camera. Cậu thử lại nhé.";
  }
}

export function PolaroidCamera({
  open,
  onClose,
  onCapture,
}: {
  open: boolean;
  onClose: () => void;
  onCapture: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLCanvasElement>(null);
  const frameArt = useRef<FrameArt | null>(null);
  const capturedPhoto = useRef<HTMLCanvasElement | null>(null);
  const saveLink = useRef<HTMLAnchorElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const request = useRef(0);
  const [camera, setCamera] = useState<CameraState>("loading");
  const [facing, setFacing] = useState<Facing>("user");
  const [notice, setNotice] = useState("");
  const [photo, setPhoto] = useState("");
  const [themeIndex, setThemeIndex] = useState(0);
  const [frameReady, setFrameReady] = useState(false);
  const [frameError, setFrameError] = useState(false);

  const stopCamera = useCallback(() => {
    request.current += 1;
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
    if (video.current) video.current.srcObject = null;
  }, []);

  const startCamera = useCallback(
    async (preferred: Facing, previous?: Facing) => {
      stopCamera();
      const id = request.current;
      setCamera("loading");
      setNotice("");
      const media = navigator.mediaDevices;
      if (!media?.getUserMedia) {
        setCamera("error");
        setNotice(
          window.isSecureContext
            ? "Trình duyệt này không hỗ trợ mở camera."
            : "Hãy mở website qua HTTPS để dùng camera.",
        );
        return;
      }

      const resolution = { width: { ideal: 1600 }, height: { ideal: 1200 } };
      let selected = preferred;
      try {
        let next: MediaStream;
        try {
          next = await media.getUserMedia({
            audio: false,
            video: {
              ...resolution,
              facingMode: previous
                ? { exact: preferred }
                : { ideal: preferred },
            },
          });
        } catch (error) {
          if (id !== request.current) return;
          const name = (error as DOMException)?.name;
          if (
            !previous ||
            (name !== "OverconstrainedError" && name !== "NotFoundError")
          )
            throw error;
          selected = previous;
          next = await media.getUserMedia({
            audio: false,
            video: { ...resolution, facingMode: { ideal: previous } },
          });
        }

        const player = video.current;
        if (id !== request.current || !dialog.current?.open || !player) {
          next.getTracks().forEach((track) => track.stop());
          return;
        }

        stream.current = next;
        const track = next.getVideoTracks()[0];
        const actualFacing = track.getSettings().facingMode;
        setFacing(
          actualFacing === "user" || actualFacing === "environment"
            ? actualFacing
            : selected,
        );
        if (selected !== preferred)
          setNotice("Thiết bị không có camera ở phía còn lại.");
        track.addEventListener(
          "ended",
          () => {
            if (request.current !== id) return;
            stopCamera();
            setCamera("error");
            setNotice(
              "Camera đã ngắt kết nối. Cậu có thể mở lại để chụp tiếp.",
            );
          },
          { once: true },
        );

        player.srcObject = next;
        await player.play();
        if (id === request.current) setCamera("ready");
      } catch (error) {
        if (id !== request.current) return;
        stopCamera();
        setCamera("error");
        setNotice(cameraError(error));
      }
    },
    [stopCamera],
  );

  useEffect(() => {
    const element = dialog.current;
    const artwork = frame.current;
    if (!open || !element || !artwork) return;

    let cancelled = false;
    function closeOnPageHide() {
      stopCamera();
      element?.close();
    }

    setPhoto("");
    capturedPhoto.current = null;
    frameArt.current = null;
    setThemeIndex(0);
    setFacing("user");
    setFrameReady(false);
    setFrameError(false);
    element.showModal();
    void loadFrameArt().then((assets) => {
      if (cancelled) return;
      paintFrame(artwork, frameThemes[0], assets);
      frameArt.current = assets;
      setFrameReady(true);
    }).catch(() => {
      if (!cancelled) setFrameError(true);
    });
    void startCamera("user");
    window.addEventListener("pagehide", closeOnPageHide);
    return () => {
      cancelled = true;
      window.removeEventListener("pagehide", closeOnPageHide);
      stopCamera();
      element.close();
    };
  }, [open, startCamera, stopCamera]);

  const hasPhoto = Boolean(photo);
  useEffect(() => {
    if (hasPhoto) saveLink.current?.focus();
  }, [hasPhoto]);

  function dismiss() {
    stopCamera();
    capturedPhoto.current = null;
    setPhoto("");
    onClose();
  }

  function close() {
    dialog.current?.close();
    dismiss();
  }

  function capture() {
    if (camera !== "ready" || !frameReady || !video.current || !frame.current)
      return;
    try {
      const snapshot = capturePhoto(video.current, facing === "user");
      const image = composeFramedPhoto(snapshot, frame.current);
      capturedPhoto.current = snapshot;
      stopCamera();
      setPhoto(image);
      setNotice("");
      onCapture();
    } catch {
      setNotice("Chưa chụp được ảnh. Cậu thử lại nhé.");
    }
  }

  function changeFrame() {
    if (!frame.current || !frameArt.current) return;
    const next = (themeIndex + 1) % frameThemes.length;
    try {
      paintFrame(frame.current, frameThemes[next], frameArt.current);
      if (capturedPhoto.current) setPhoto(composeFramedPhoto(capturedPhoto.current, frame.current));
      setThemeIndex(next);
    } catch {
      setNotice("Chưa đổi được khung. Cậu thử lại nhé.");
    }
  }

  const canSwitch =
    navigator.mediaDevices?.getSupportedConstraints?.().facingMode;
  const status = frameError
    ? "Chưa tạo được khung ảnh. Hãy đóng và mở lại để thử lại."
    : notice ||
      (photo
        ? "Ảnh đã sẵn sàng để lưu."
        : camera === "loading"
          ? "Đang mở camera…"
          : camera === "ready"
            ? "Căn khung rồi bấm Chụp ảnh nhé!"
            : "");

  return (
    <dialog
      className="polaroid-dialog"
      ref={dialog}
      aria-labelledby="polaroid-title"
      onClose={() => {
        if (open && !dialog.current?.open) dismiss();
      }}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
    >
      <div className="polaroid-sheet">
        <header className="polaroid-header">
          <h3 id="polaroid-title">
            <Camera size={21} aria-hidden="true" /> Ảnh kỷ niệm
          </h3>
          <button
            type="button"
            className="round-control polaroid-close"
            aria-label="Đóng ảnh kỷ niệm"
            onClick={close}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <figure
          className="polaroid-print"
          style={{ aspectRatio: `${frameSize.width} / ${frameSize.height}` }}
        >
          <div className="polaroid-viewfinder" style={viewfinder}>
            {camera !== "ready" && <TheaterArt garden />}
            <video
              ref={video}
              autoPlay
              muted
              playsInline
              aria-hidden="true"
              data-mirrored={facing === "user"}
              data-ready={camera === "ready"}
            />
            {!photo && camera === "ready" && canSwitch && (
              <span className="polaroid-camera-label">
                {facing === "user" ? "Camera trước" : "Camera sau"}
              </span>
            )}
          </div>
          <canvas
            className="polaroid-artwork"
            ref={frame}
            width={frameSize.width}
            height={frameSize.height}
            aria-hidden="true"
          />
          {photo && (
            <img
              className="polaroid-capture"
              src={photo}
              alt="Ảnh kỷ niệm với logo Trường Đại học FPT ở phía trên"
            />
          )}
        </figure>
        <div className="polaroid-frame-picker">
          <button type="button" className="button button-quiet" disabled={!frameReady} onClick={changeFrame}>
            <Images size={17} aria-hidden="true" /> Đổi khung
          </button>
          <span className="polaroid-frame-name" aria-live="polite">
            {frameThemes[themeIndex].label} <small>{themeIndex + 1}/{frameThemes.length}</small>
          </span>
        </div>
        <p className="polaroid-status" role="status">
          {status}
        </p>
        <div className="polaroid-actions">
          {photo ? (
            <>
              <button
                type="button"
                className="button button-quiet"
                onClick={() => {
                  capturedPhoto.current = null;
                  setPhoto("");
                  void startCamera(facing);
                }}
              >
                <RotateCcw size={17} aria-hidden="true" /> Chụp lại
              </button>
              <a
                className="button button-primary"
                ref={saveLink}
                href={photo}
                download="anh-ky-niem.png"
              >
                <Download size={18} aria-hidden="true" /> Lưu ảnh
              </a>
            </>
          ) : (
            <>
              {canSwitch && camera !== "error" && (
                <button
                  type="button"
                  className="button button-quiet"
                  disabled={camera !== "ready"}
                  onClick={() =>
                    void startCamera(
                      facing === "user" ? "environment" : "user",
                      facing,
                    )
                  }
                >
                  <SwitchCamera size={18} aria-hidden="true" /> Đổi camera
                </button>
              )}
              {camera === "error" ? (
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => void startCamera(facing)}
                >
                  <RotateCcw size={17} aria-hidden="true" /> Thử lại
                </button>
              ) : (
                <button
                  type="button"
                  className="button button-primary"
                  disabled={camera !== "ready" || !frameReady}
                  onClick={capture}
                >
                  <Camera size={19} aria-hidden="true" /> Chụp ảnh
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
