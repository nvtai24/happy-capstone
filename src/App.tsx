import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { CircleHelp, Menu, Sparkles, X } from "lucide-react";
import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import OpeningScene from "./scenes/OpeningScene";
import CelebrationScene from "./scenes/CelebrationScene";
import { celebration, scenes } from "./data/celebration.config";
import type { SceneId } from "./data/types";
import { StampArt } from "./components/illustrations/TheaterArt";
import { AudioControls } from "./components/AudioControls";
import { useSoundEffects } from "./hooks/useSoundEffects";

const CozyRestScene = lazy(() => import("./scenes/CozyRestScene"));
const MemoriesScene = lazy(() => import("./scenes/MemoriesScene"));
const LettersScene = lazy(() => import("./scenes/LettersScene"));
const FinaleScene = lazy(() => import("./scenes/FinaleScene"));
const sceneComponents = [
  OpeningScene,
  CelebrationScene,
  CozyRestScene,
  MemoriesScene,
  LettersScene,
  FinaleScene,
];
const motionPreference = "(prefers-reduced-motion: reduce)";

function readPreference(key: string) {
  try {
    return localStorage.getItem(`creative-stars:${key}`);
  } catch {
    return null;
  }
}

function savePreference(key: string, value: boolean | number) {
  try {
    localStorage.setItem(`creative-stars:${key}`, String(value));
  } catch {
    /* Optional on restricted browsers. */
  }
}

function LoadingScene() {
  return (
    <div className="scene-loading" role="status">
      <div className="loading-cast">
        <img
          src="/assets/mascots/mochi-cat.svg"
          width="68"
          height="62"
          alt=""
        />
        <StampArt />
        <img
          src="/assets/mascots/bubu-bunny.svg"
          width="68"
          height="62"
          alt=""
        />
      </div>
      <span>Đang gom một chút đáng yêu…</span>
    </div>
  );
}

function SceneReady({
  id,
  onReady,
  children,
}: {
  id: SceneId;
  onReady: (id: SceneId) => void;
  children: ReactNode;
}) {
  useLayoutEffect(() => onReady(id), [id, onReady]);
  return children;
}

export default function App() {
  const [active, setActive] = useState<SceneId>("opening");
  const [mountedThrough, setMountedThrough] = useState(2);
  const [menu, setMenu] = useState(false);
  const [systemReduced, setSystemReduced] = useState(
    () => matchMedia(motionPreference).matches,
  );
  const [motionOff, setMotionOff] = useState(
    () => readPreference("motion-off") === "true",
  );
  const [musicOn, setMusicOn] = useState(
    () => readPreference("music-on") !== "false",
  );
  const [effectsOn, setEffectsOn] = useState(
    () => readPreference("effects-on") !== "false",
  );
  const [audioError, setAudioError] = useState(false);
  const [volume, setVolume] = useState(() => {
    const saved = readPreference("volume");
    return saved === null || !Number.isFinite(Number(saved))
      ? 36
      : Math.max(0, Math.min(100, Number(saved)));
  });
  const audio = useRef<HTMLAudioElement>(null);
  const scrollFrame = useRef<number | undefined>(undefined);
  const readyScenes = useRef(new Set<SceneId>());
  const destination = useRef<{ index: number; instant: boolean } | null>(null);
  const reducedMotion = systemReduced || motionOff;
  const flags = celebration.presentation;
  const hasMusic = flags.enableAudio && celebration.audio.music;
  const hasSceneEffects =
    flags.enableAudio && Object.values(celebration.audio.effects).some(Boolean);
  const hasEffects = hasSceneEffects || Boolean(
    flags.enableAudio && (celebration.audio.opening || celebration.audio.curtain),
  );
  const canPlayMusic = Boolean(hasMusic && musicOn && volume > 0);
  const effects = useSoundEffects(
    celebration.audio.effects,
    hasSceneEffects && effectsOn,
    volume,
    () => setAudioError(true),
  );

  useEffect(() => {
    const query = matchMedia(motionPreference);
    const update = () => setSystemReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const scrollToDestination = useCallback(() => {
    const next = destination.current;
    if (
      !next ||
      scenes
        .slice(0, next.index + 1)
        .some(({ id }) => !readyScenes.current.has(id))
    )
      return;
    cancelAnimationFrame(scrollFrame.current ?? 0);
    scrollFrame.current = requestAnimationFrame(() => {
      if (destination.current !== next) return;
      destination.current = null;
      const section = document.getElementById(scenes[next.index].id);
      section?.scrollIntoView({
        behavior: next.instant ? "instant" : "smooth",
      });
    });
  }, []);

  const onSceneReady = useCallback(
    (scene: SceneId) => {
      readyScenes.current.add(scene);
      scrollToDestination();
    },
    [scrollToDestination],
  );

  const queueNavigation = useCallback(
    (scene: SceneId, instant: boolean) => {
      const index = scenes.findIndex(({ id }) => id === scene);
      destination.current = { index, instant };
      setMountedThrough((previous) => Math.max(previous, index + 1));
      scrollToDestination();
    },
    [scrollToDestination],
  );

  const goTo = useCallback(
    (scene: SceneId) => {
      setMenu(false);
      if (location.hash !== `#${scene}`)
        history.pushState(null, "", `#${scene}`);
      queueNavigation(scene, reducedMotion);
    },
    [queueNavigation, reducedMotion],
  );

  useEffect(() => {
    const trackHash = () => {
      const scene = scenes.find(({ id }) => `#${id}` === location.hash);
      if (scene) queueNavigation(scene.id, true);
    };
    trackHash();
    window.addEventListener("hashchange", trackHash);
    return () => {
      window.removeEventListener("hashchange", trackHash);
      cancelAnimationFrame(scrollFrame.current ?? 0);
    };
  }, [queueNavigation]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = Math.min(390, window.innerHeight * 0.52);
        let current = 0;
        let nearby = 2;
        scenes.forEach(({ id }, index) => {
          const rect = document.getElementById(id)?.getBoundingClientRect();
          if (rect && rect.top <= marker) current = index;
          if (rect && rect.top < window.innerHeight + 550)
            nearby = Math.max(nearby, index + 1);
        });
        setMountedThrough((previous) => Math.max(previous, nearby));
        setActive(scenes[current].id);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [mountedThrough]);

  useEffect(() => {
    if (audio.current) audio.current.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    const player = audio.current;
    if (!player || !canPlayMusic) return;
    let cancelled = false;

    function stopListening() {
      window.removeEventListener("click", retryPlayback, true);
      window.removeEventListener("keydown", retryPlayback, true);
    }

    async function startPlayback(element: HTMLAudioElement) {
      try {
        await element.play();
        if (!cancelled) stopListening();
      } catch (error) {
        if (cancelled || (error instanceof DOMException && error.name === "NotAllowedError")) return;
        stopListening();
        setAudioError(true);
      }
    }

    function retryPlayback() {
      if (player) void startPlayback(player);
    }

    window.addEventListener("click", retryPlayback, true);
    window.addEventListener("keydown", retryPlayback, true);
    void startPlayback(player);
    return () => {
      cancelled = true;
      stopListening();
      player.pause();
    };
  }, [canPlayMusic]);

  function toggleMusic() {
    const next = !musicOn;
    setMusicOn(next);
    savePreference("music-on", next);
    if (next && volume > 0) {
      // Try within the click handler for browsers that require a direct gesture.
      void audio.current?.play().catch(() => {});
    }
  }

  function toggleEffects() {
    const next = !effectsOn;
    setEffectsOn(next);
    savePreference("effects-on", next);
  }

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "never"}>
      <LazyMotion features={domAnimation}>
        <div
          className={`app-frame ${reducedMotion ? "reduce-motion" : ""}`}
          style={Object.fromEntries(
            Object.entries(celebration.theme).map(([name, color]) => [
              `--${name}`,
              color,
            ]),
          )}
        >
          <a
            className="skip-to-content"
            href="#celebration"
            onClick={(event) => {
              event.preventDefault();
              goTo("celebration");
              document
                .getElementById("celebration")
                ?.focus({ preventScroll: true });
            }}
          >
            Đến lời chúc mừng
          </a>
          <header className="site-header">
            <div className="header-inner">
              <a
                className="site-brand"
                href="#opening"
                onClick={(event) => {
                  event.preventDefault();
                  goTo("opening");
                }}
              >
                <img src="/favicon.svg" width="37" height="37" alt="" />
                <span>
                  <b>{celebration.title}</b>
                  <small>{celebration.vietnameseTitle}</small>
                </span>
              </a>
              <nav
                id="scene-nav"
                className={`site-nav ${menu ? "menu-open" : ""}`}
                aria-label="Các cảnh"
              >
                {scenes.map(({ id, label }) => (
                  <a
                    href={`#${id}`}
                    key={id}
                    aria-current={active === id ? "location" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(id);
                    }}
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <div className="header-controls">
                {(hasMusic || hasEffects) && (
                  <AudioControls
                    music={
                      hasMusic
                        ? { on: musicOn, toggle: toggleMusic }
                        : undefined
                    }
                    effects={
                      hasEffects
                        ? { on: effectsOn, toggle: toggleEffects }
                        : undefined
                    }
                    volume={volume}
                    onVolumeChange={(value) => {
                      setVolume(value);
                      savePreference("volume", value);
                    }}
                  />
                )}
                {/* <button type="button" className="round-control motion-control" title={systemReduced ? 'Thiết bị đang giảm chuyển động' : motionOff ? 'Bật lại chuyển động' : 'Giảm chuyển động'} aria-label="Giảm chuyển động" aria-pressed={reducedMotion} onClick={() => { const value = !motionOff; setMotionOff(value); savePreference('motion-off', value) }} disabled={systemReduced}><Sparkles size={17}/></button> */}
                <button
                  type="button"
                  className="round-control nav-toggle"
                  onClick={() => setMenu(!menu)}
                  aria-controls="scene-nav"
                  aria-expanded={menu}
                  aria-label={menu ? "Đóng mục lục" : "Mở mục lục"}
                >
                  {menu ? <X size={19} /> : <Menu size={19} />}
                </button>
              </div>
            </div>
            <div className="reading-progress" aria-hidden="true">
              <span
                style={{
                  width: `${((scenes.findIndex(({ id }) => id === active) + 1) / scenes.length) * 100}%`,
                }}
              />
            </div>
          </header>
          {hasMusic && (
            <audio
              ref={audio}
              src={celebration.audio.music}
              preload="none"
              loop
              onError={() => setAudioError(true)}
            />
          )}
          {audioError && (
            <div className="audio-error" role="status">
              <CircleHelp size={17} /> Âm thanh hiện chưa phát được.{" "}
              <button
                onClick={() => setAudioError(false)}
                aria-label="Đóng thông báo"
              >
                <X size={16} />
              </button>
            </div>
          )}
          <main id="storybook">
            {scenes.map(({ id }, index) => {
              const Scene = sceneComponents[index];
              return (
                <section
                  className={`story-scene scene-${id} ${active === id ? "scene-active" : ""}`}
                  id={id}
                  key={id}
                  aria-labelledby={`${id}-title`}
                  tabIndex={-1}
                >
                  {index < mountedThrough ? (
                    <Suspense fallback={<LoadingScene />}>
                      <SceneReady id={id} onReady={onSceneReady}>
                        <Scene
                          active={active === id}
                          reducedMotion={reducedMotion}
                          effectsEnabled={hasEffects && effectsOn}
                          volume={volume}
                          goTo={goTo}
                          playSound={effects.play}
                        />
                      </SceneReady>
                    </Suspense>
                  ) : (
                    <div className="scene-reservation" aria-hidden="true" />
                  )}
                </section>
              );
            })}
          </main>
          <footer className="site-footer">
            <img src="/favicon.svg" width="23" height="23" alt="" />
            <span>{celebration.title}</span>
          </footer>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}
