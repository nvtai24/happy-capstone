import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { LockKeyhole, MailOpen, X } from "lucide-react";
import { celebration, displayName } from "../data/celebration.config";
import type { FriendProfile, SceneProps } from "../data/types";
import { Character } from "../components/characters/Character";
import { Mascot } from "../components/mascots/Mascot";
import "./letters.css";

function EnvelopeIllustration({ lavender }: { lavender: boolean }) {
  const paper = lavender ? "#eae0f8" : "#f9d6d7";
  const fold = lavender ? "#d9c9ef" : "#f1bec5";

  return (
    <svg className="letter-envelope" viewBox="0 0 172 116" aria-hidden="true">
      <path
        d="M26 34 84 10l63 24v55H26Z"
        fill={fold}
        stroke="#79564b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M41 21c31 3 59 1 86-5l9 66-92 8Z"
        fill="#fff8e9"
        stroke="#79564b"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M56 36q26 1 54-5m-51 14q20 0 35-3"
        stroke="#cda88c"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M24 34q62 11 124 0l-2 65q-62 8-121-1Z"
        fill={paper}
        stroke="#79564b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="m26 95 49-35m70 35L97 59"
        stroke="#a98278"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M25 35q41 36 61 39 15 1 61-39"
        fill={fold}
        stroke="#79564b"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M83 60q8-5 14 2 8 7 0 14-7 6-15 0-7-7 1-16Z"
        fill={lavender ? "#af91d0" : "#d77891"}
        stroke="#79564b"
        strokeWidth="1.3"
      />
      <path d="M90 63q1 5 6 5-5 1-6 6-1-5-6-6 5 0 6-5Z" fill="#fff5d4" />
      <path
        d="M14 18q.8 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8Zm145 51q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8Z"
        fill="#f1c881"
      />
      <path
        d="m149 14 4-7m1 10 9-1m-150 78 1 5m-7-10-5 3"
        fill="none"
        stroke="#b28671"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LetterDialog({
  friend,
  reducedMotion,
  onClose,
  onRead,
}: {
  friend: FriendProfile;
  reducedMotion: boolean;
  onClose: () => void;
  onRead: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);
  const letterTitle = useRef<HTMLHeadingElement>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [incorrect, setIncorrect] = useState(false);
  const [skip, setSkip] = useState(reducedMotion);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) {
      element.showModal();
      passwordInput.current?.focus({ preventScroll: true });
    }
    const closeOnNavigation = () => element?.close();
    window.addEventListener("hashchange", closeOnNavigation);
    return () => window.removeEventListener("hashchange", closeOnNavigation);
  }, []);

  useEffect(() => {
    if (unlocked) letterTitle.current?.focus({ preventScroll: true });
  }, [unlocked]);

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (passwordInput.current?.value !== celebration.letterPassword) {
      setIncorrect(true);
      passwordInput.current?.focus();
      passwordInput.current?.select();
      return;
    }
    setUnlocked(true);
    onRead();
  }

  function readAgain() {
    onRead();
    setSkip(reducedMotion);
    setReplay((previous) => previous + 1);
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  return (
    <dialog
      className={
        "letter-dialog letter-dialog--" +
        friend.id +
        (unlocked ? "" : " letter-dialog--locked")
      }
      ref={dialog}
      aria-labelledby="letter-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          ) {
            dialog.current?.close();
          }
        }
      }}
    >
      <div className="letter-dialog-controls">
        {/* {unlocked && !skip && !reducedMotion && (
          <button type="button" onClick={() => setSkip(true)} className="letter-text-button">Bỏ qua hiệu ứng</button>
        )} */}
        <button
          type="button"
          aria-label="Đóng thư"
          onClick={() => dialog.current?.close()}
          className="letter-dialog-close"
        >
          <X size={21} aria-hidden="true" />
        </button>
      </div>
      {!unlocked ? (
        <form className="letter-unlock" onSubmit={unlock}>
          <span className="letter-lock-mark">
            <LockKeyhole size={22} aria-hidden="true" />
          </span>
          <h3 id="letter-dialog-title">Dành cho {displayName(friend)}</h3>
          <label htmlFor="letter-password">Mật khẩu</label>
          <input
            ref={passwordInput}
            id="letter-password"
            name="letter-password"
            type="password"
            required
            aria-invalid={incorrect}
            aria-describedby={incorrect ? "letter-password-error" : undefined}
            onChange={() => setIncorrect(false)}
          />
          {incorrect && (
            <p
              className="letter-password-error"
              id="letter-password-error"
              role="alert"
            >
              Mật khẩu chưa đúng. Thử lại nhé!
            </p>
          )}
          <button
            type="submit"
            className="button button-primary letter-unlock-button"
          >
            <MailOpen size={17} aria-hidden="true" /> Mở thư
          </button>
        </form>
      ) : (
        <>
          <article
            className={
              "letter-sheet" +
              (!skip && !reducedMotion ? " letter-sheet--unfold" : "")
            }
            key={replay}
          >
            <div className="letter-sheet-delivery">
              <span className="letter-sheet-eyebrow">Một lá thư nhỏ</span>
              <span className="letter-sheet-bubu" aria-hidden="true">
                <Mascot
                  kind="bubu"
                  action="deliver"
                  active={!skip && !reducedMotion}
                />
              </span>
            </div>
            <h3 ref={letterTitle} tabIndex={-1} id="letter-dialog-title">
              Dành cho {displayName(friend)}
            </h3>
            <div className="letter-sheet-body">
              {friend.letter.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            {celebration.senderSignature && (
              <p className="letter-signature">{celebration.senderSignature}</p>
            )}
          </article>
          <div className="letter-dialog-actions">
            <button
              type="button"
              className="letter-text-button"
              onClick={readAgain}
            >
              Đọc lại
            </button>
            <button
              type="button"
              className="letter-text-button"
              onClick={() => dialog.current?.close()}
            >
              Đóng thư
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}

export default function LettersScene({
  active,
  reducedMotion,
  playSound,
}: SceneProps) {
  const [selected, setSelected] = useState<FriendProfile | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const interactions = celebration.presentation.enableCharacterInteractions;

  function openLetter(friend: FriendProfile, button?: HTMLButtonElement) {
    opener.current =
      button ??
      (document.activeElement instanceof HTMLButtonElement
        ? document.activeElement
        : null);
    setSelected(friend);
  }

  function closeLetter() {
    setSelected(null);
    opener.current?.focus();
    opener.current = null;
  }

  return (
    <div className="letters-scene" data-playing={active && !reducedMotion}>
      <header className="letters-heading">
        <p className="scene-kicker">Hai lá thư nhỏ</p>
        <h2 id="letters-title" className="scene-title">
          Có vài điều
          <br className="letters-title-break" /> muốn nói...
        </h2>
        {celebration.sharedMessage && (
          <p className="letters-shared">{celebration.sharedMessage}</p>
        )}
      </header>
      <div className="letters-layout">
        {celebration.friends.map((friend) => (
          <button
            key={friend.id}
            type="button"
            className={"letter-card letter-card--" + friend.id}
            onClick={(event) => openLetter(friend, event.currentTarget)}
            aria-haspopup="dialog"
          >
            <EnvelopeIllustration lavender={friend.id === "lavender"} />
            <span className="letter-recipient">
              Dành cho {displayName(friend)}
            </span>
            <span className="letter-card-action">
              <LockKeyhole size={16} aria-hidden="true" /> Mở thư
            </span>
          </button>
        ))}
      </div>
      <div className="letters-garden-art">
        <div className="letters-petals" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <svg className="letters-butterfly" viewBox="0 0 44 34" width="37">
            <path
              d="M21 18Q3 22 4 9c1-8 12-6 17 6Q30 0 38 6q8 10-16 13"
              fill="#f8c2cc"
              stroke="#a6727b"
              strokeWidth="1.4"
            />
            <path
              d="M22 16q-3-6-8-7m8 7q3-5 8-6m-8 5-1 11"
              fill="none"
              stroke="#a6727b"
              strokeLinecap="round"
              strokeWidth="1.4"
            />
          </svg>
        </div>
        <div className="letters-duo">
          <Character
            kind="strawberry"
            outfit="cozy"
            action={selected?.id === "strawberry" ? "blush" : "sit"}
            active={active && !reducedMotion}
            facing="right"
            label={"Đọc thư của " + displayName(celebration.friends[0])}
            onClick={
              interactions
                ? () => openLetter(celebration.friends[0])
                : undefined
            }
          />
          <Character
            kind="lavender"
            outfit="cozy"
            action={selected?.id === "lavender" ? "blush" : "sit"}
            active={active && !reducedMotion}
            facing="left"
            label={"Đọc thư của " + displayName(celebration.friends[1])}
            onClick={
              interactions
                ? () => openLetter(celebration.friends[1])
                : undefined
            }
          />
        </div>
        <Mascot
          kind="bubu"
          className="letters-bubu"
          action={selected ? "deliver" : "hop"}
          active={active && !reducedMotion}
        />
      </div>
      {selected && (
        <LetterDialog
          friend={selected}
          reducedMotion={reducedMotion}
          onClose={closeLetter}
          onRead={() => playSound("paper")}
        />
      )}
    </div>
  );
}
