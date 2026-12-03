// Reconstructed from your published prototype; editable React source.
import { Icon } from "./shared.jsx";
import { audio } from "./../lib/audio.js";
import { paintDisc } from "./../lib/artwork.js";
import * as React from "react";
export let DISC_COLOURS = [
  "#7a6cff",
  "#ff6b6b",
  "#ffb347",
  "#3ddc97",
  "#4cc9f0",
  "#f15bb5",
];
export let TRACK_PROMPTS = [
  "The opening act",
  "Our song",
  "Crowd singing along",
  "The walk home",
  "Encore",
  "Midnight drive",
];
export function MusicStudio({ onClose: onClose, onPlace: onPlace }) {
  let [stage, setStage] = React.useState("insert"),
    [tracks, setTracks] = React.useState([]),
    [trackInput, setTrackInput] = React.useState(""),
    [u, d] = React.useState(""),
    [p, f] = React.useState(""),
    [m, g] = React.useState(DISC_COLOURS[0]),
    [v, x] = React.useState(0),
    [_, y] = React.useState(null),
    M = React.useRef(null),
    b = React.useRef({
      burn: 0,
    }),
    S = React.useRef(null),
    w = React.useRef(0),
    T = React.useRef({
      x: 0,
      y: 0,
      px: 0,
      py: 0,
    }),
    E = (e) => {
      let t = M.current?.getContext("2d");
      t &&
        paintDisc(t, 480, {
          tint: m,
          burn: e,
          seed: 7,
          note: p.trim() || undefined,
          tracks: tracks.length,
        });
    };
  React.useEffect(() => {
    E(b.current.burn);
  });
  React.useEffect(() => {
    let t = (t) => {
      "Escape" === t.key && "burning" !== stage && onClose();
    };
    window.addEventListener("keydown", t);
    return () => window.removeEventListener("keydown", t);
  });
  React.useEffect(
    () => () => {
      cancelAnimationFrame(w.current);
      S.current?.();
    },
    [],
  );
  let A = () => {
      audio.sfx("cdIn");
      y(null);
      setStage("tracks");
    },
    R = (e) => {
      let t = e.trim();
      t &&
        !(tracks.length >= 8) &&
        (audio.note(tracks.length + 2),
        setTracks((e) => [...e, t.slice(0, 60)]),
        setTrackInput(""));
    },
    C = Math.min(tracks.length - 1, Math.floor(v * tracks.length));
  return (
    <div
      className="rise fixed inset-0 z-30 overflow-auto bg-[#f7f6f3]/90 px-5 py-16 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Burn a CD"
    >
      <button
        type="button"
        onClick={onClose}
        disabled={"burning" === stage}
        aria-label="Close"
        className="absolute top-5 right-5 grid size-10 place-items-center rounded-full border border-line bg-white hover:border-ink sm:right-8"
      >
        <Icon name="close" />
      </button>
      <div className="mx-auto grid max-w-[60rem] gap-10 md:grid-cols-[minmax(0,22rem)_1fr] md:items-center">
        <div
          className="relative mx-auto h-[24rem] w-full max-w-[22rem] select-none"
          aria-hidden={undefined}
        >
          <canvas
            ref={M}
            width={480}
            height={480}
            role="img"
            aria-label="A compact disc"
            onPointerDown={(e) => {
              "insert" === stage &&
                (e.currentTarget.setPointerCapture(e.pointerId),
                (T.current = {
                  x: e.clientX,
                  y: e.clientY,
                  px: _?.x ?? 0,
                  py: _?.y ?? 0,
                }),
                y({
                  x: 0,
                  y: 0,
                }));
            }}
            onPointerMove={(e) => {
              "insert" === stage &&
                e.currentTarget.hasPointerCapture(e.pointerId) &&
                y({
                  x: e.clientX - T.current.x,
                  y: e.clientY - T.current.y,
                });
            }}
            onPointerUp={() => {
              "insert" === stage && (_ && _.y > 130 ? A() : y(null));
            }}
            className={`disc absolute top-0 left-1/2 size-[15rem] touch-none ${"insert" === stage ? "" : "tracks" === stage ? "disc-in" : "burning" === stage ? "disc-in disc-spin" : "disc-out"} ${"insert" === stage ? "cursor-grab" : ""}`}
            style={
              "insert" === stage && _
                ? {
                    transform: `translate(calc(-50% + ${_.x}px), ${_.y}px)`,
                    transition: "none",
                  }
                : undefined
            }
          />
          <div className="burner absolute inset-x-0 bottom-0 h-[9.5rem] rounded-[1.1rem]">
            <div
              className="burner-slot"
              data-lit={"burning" === stage ? "on" : undefined}
            />
            <div
              className="burner-laser"
              style={{
                opacity: +("burning" === stage),
                left: `${12 + 76 * v}%`,
              }}
            />
            <p className="label absolute bottom-3 left-5 !text-white/55">
              {"SEO · BURN-1"}
            </p>
            <span
              className="burner-led"
              data-on={
                "burning" === stage || "tracks" === stage ? "on" : undefined
              }
            />
          </div>
          {"insert" === stage && (
            <p className="label absolute top-[17rem] left-0 right-0 text-center">
              {"Drag the blank disc into the burner"}
            </p>
          )}
        </div>
        <div className="min-w-0">
          {"insert" === stage && (
            <div className="rise">
              <h2 className="question !text-[clamp(2rem,4vw,3.2rem)]">
                {"Burn a disc for a memory."}
              </h2>
              <p className="mt-4 max-w-[30rem] text-[15px] leading-relaxed text-mute">
                {
                  "A gig, a road trip, a song on repeat. Slide a blank disc into the burner, choose what goes on it, and it will join the museum."
                }
              </p>
              <button type="button" className="btn btn-solid mt-6" onClick={A}>
                {"Insert a blank disc "}
                <Icon name="arrow" />
              </button>
            </div>
          )}
          {"tracks" === stage && (
            <div className="rise grid gap-5">
              <div>
                <p className="label mb-2">{"01 · The songs"}</p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    R(trackInput);
                  }}
                  className="flex gap-2"
                >
                  <label className="sr-only" htmlFor="song">
                    {"Add a song"}
                  </label>
                  <input
                    id="song"
                    value={trackInput}
                    maxLength={60}
                    onChange={(e) => setTrackInput(e.target.value)}
                    placeholder="A song or a sound from that day…"
                    className="answer !text-[1.1rem]"
                  />
                  <button
                    type="submit"
                    className="btn shrink-0"
                    disabled={!trackInput.trim() || tracks.length >= 8}
                  >
                    {"Add"}
                  </button>
                </form>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TRACK_PROMPTS.map((e) => (
                    <button
                      type="button"
                      className="pill"
                      onClick={() => R(e)}
                      key={e}
                    >
                      {e}
                    </button>
                  ))}
                </div>
                {tracks.length > 0 && (
                  <ol className="mt-4 divide-y divide-line border-y border-line text-[15px]">
                    {tracks.map((e, t) => (
                      <li
                        className="flex items-center justify-between gap-3 py-2"
                        key={`${e}${t}`}
                      >
                        <span className="min-w-0 truncate">
                          <span className="label mr-3">
                            {String(t + 1).padStart(2, "0")}
                          </span>
                          {e}
                        </span>
                        <button
                          type="button"
                          aria-label={`Remove ${e}`}
                          className="text-mute hover:text-ink"
                          onClick={() =>
                            setTracks((e) => e.filter((e, i) => i !== t))
                          }
                        >
                          <Icon name="close" />
                        </button>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              <div>
                <p className="label mb-2">{"02 · The cover"}</p>
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="radiogroup"
                  aria-label="Disc colour"
                >
                  {DISC_COLOURS.map((e) => (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={m === e}
                      aria-label={`Colour ${e}`}
                      onClick={() => g(e)}
                      className={`size-8 rounded-full border-2 ${m === e ? "border-ink" : "border-transparent"}`}
                      style={{
                        background: e,
                      }}
                      key={e}
                    />
                  ))}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <label className="field">
                    {"Title"}
                    <input
                      value={u}
                      maxLength={40}
                      onChange={(e) => d(e.target.value)}
                      placeholder="Mixtape for the drive home"
                    />
                  </label>
                  <label className="field">
                    {"Written on the disc"}
                    <input
                      value={p}
                      maxLength={26}
                      onChange={(e) => f(e.target.value)}
                      placeholder="a handwritten note"
                      style={{
                        fontFamily: '"Caveat", cursive',
                        fontSize: "1.3rem",
                      }}
                    />
                  </label>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-solid w-fit"
                disabled={!tracks.length}
                onClick={function () {
                  if (!tracks.length) return;
                  audio.sfx("laser");
                  S.current = audio.burnLoop();
                  setStage("burning");
                  let e = Math.min(8e3, Math.max(2800, 1500 * tracks.length)),
                    t = performance.now(),
                    i = (r) => {
                      let a = Math.min(1, (r - t) / e);
                      b.current.burn = a;
                      x(a);
                      E(a);
                      a < 1
                        ? (w.current = requestAnimationFrame(i))
                        : (S.current?.(),
                          audio.sfx("chime"),
                          setStage("done"),
                          setTimeout(() => audio.sfx("cdOut"), 500));
                    };
                  w.current = requestAnimationFrame(i);
                }}
              >
                {"Burn"}{" "}
                {tracks.length
                  ? `${tracks.length} ${1 === tracks.length ? "song" : "songs"}`
                  : "disc"}{" "}
                <Icon name="arrow" />
              </button>
            </div>
          )}
          {"burning" === stage && (
            <div role="status" className="rise">
              <h2 className="question !text-[clamp(2rem,4vw,3.2rem)]">
                {"Burning…"}
              </h2>
              <p className="mt-4 text-[15px] text-mute">
                {"Track "}
                {C + 1}
                {" of "}
                {tracks.length}
                {":"} <span className="text-ink">{tracks[C]}</span>
              </p>
              <div className="mt-5 h-1 w-full max-w-sm bg-line">
                <div
                  className="h-full bg-ink"
                  style={{
                    width: `${100 * v}%`,
                  }}
                />
              </div>
            </div>
          )}
          {"done" === stage && (
            <div className="rise">
              <h2 className="question !text-[clamp(2rem,4vw,3.2rem)]">
                {"It’s ready."}
              </h2>
              <p className="mt-4 max-w-[30rem] text-[15px] leading-relaxed text-mute">
                {
                  "Take the disc out and give it a place in the museum. You can play it there on the little player beside it."
                }
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn btn-solid"
                  onClick={() => {
                    onPlace({
                      medium: "cd",
                      title: (u.trim() || "Mixtape").slice(0, 72),
                      story: p.trim() || tracks.join(" · "),
                      extra: JSON.stringify({
                        tracks: tracks,
                        note: p.trim() || undefined,
                        cover: m,
                      }),
                    });
                  }}
                >
                  {"Place it in the museum "}
                  <Icon name="arrow" />
                </button>
                <button type="button" className="btn" onClick={onClose}>
                  {"Not now"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
