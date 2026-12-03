// Reconstructed from your published prototype; editable React source.
import {
  isImageGrid,
  memorySeed,
  DIARY_MEDIA,
  MEDIA,
  parseExtra,
} from "./../lib/artwork.js";
import * as React from "react";
export let ICON_PATHS = {
  arrow: "M3 8h13m-5-5 5 5-5 5",
  diagonal: "M4 12 13 3M5 3h8v8",
  down: "M8 2v12m-4-4 4 4 4-4",
  back: "M14 8H2m5-5L2 8l5 5",
  plus: "M8 2v12M2 8h12",
  close: "m3 3 10 10m0-10L3 13",
  move: "M8 1v14M1 8h14M6 3l2-2 2 2m-4 10 2 2 2-2M3 6 1 8l2 2m10-4 2 2-2 2",
  sound: "M2 6h3l4-3v10l-4-3H2zm10-1a5 5 0 0 1 0 6m2-8a8 8 0 0 1 0 10",
  mute: "M2 6h3l4-3v10l-4-3H2zm10 0 3 4m0-4-3 4",
  frame: "M6 2H2v4m8-4h4v4M2 10v4h4m4 0h4v-4m-8-3 2 2 3-3",
  stitch: "M2 5c3-4 9-4 12 0S5 15 2 11s9-10 12-6M2 11c3 4 9 4 12 0",
  ink: "M8 1c1.5 3.5 5 6 5 9a5 5 0 1 1-10 0c0-3 3.5-5.5 5-9Z",
  wave: "M1 8h2l2-5 3 10 3-10 2 5h2",
  lock: "M4 7V5a4 4 0 0 1 8 0v2M3 7h10v7H3zm5 3v1",
};
export function Icon({ name: name, className: t = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={`size-4 shrink-0 ${t}`}
      viewBox="0 0 18 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
export function AnimatedWords({ text: text, delay: t = 0 }) {
  let i = 0;
  return (
    <span aria-label={text}>
      {text.split(" ").map((e, n) => (
        <span aria-hidden="true" className="word" key={n}>
          {[...e].map((e) => {
            let n = i++,
              r = ((7919 * n) % 100) / 100,
              a = ((104729 * n) % 100) / 100,
              s = {
                "--i": n,
                "--dx": `${(r - 0.5) * 150}px`,
                "--dy": `${(a - 0.5) * 120}px`,
                "--r": `${(r - 0.5) * 60}deg`,
                "--d": `${t}ms`,
              };
            return (
              <span className="ch" style={s} key={n}>
                {e}
              </span>
            );
          })}{" "}
        </span>
      ))}
    </span>
  );
}
export function GoButton({
  children: children,
  onClick: onClick,
  type: i = "button",
  quiet: n = false,
  disabled: r = false,
}) {
  return (
    <button
      type={i}
      onClick={onClick}
      disabled={r}
      className={`go ${n ? "go-quiet" : ""}`}
    >
      {children}
    </button>
  );
}
export function PromptStep({
  step: step,
  total: total,
  title: title,
  hint: hint,
  wide: wide,
  onTitle: onTitle,
  children: children,
}) {
  return (
    <main className="pointer-events-none absolute inset-0 z-10 flex items-end overflow-auto px-6 pt-24 pb-10 sm:px-14 sm:pb-16">
      <div
        aria-hidden="true"
        className="entry-wash pointer-events-none fixed inset-0 -z-10"
      />
      <div
        className={`pointer-events-auto w-full ${wide ? "max-w-[64rem]" : "max-w-[54rem]"}`}
        key={step}
      >
        <p className="label light-in mb-4">
          {"0"}
          {step} <span className="mx-1 text-line">{"/"}</span>
          {" 0"}
          {total}
        </p>
        <h1
          className={`question ${onTitle ? "cursor-pointer" : ""}`}
          onClick={onTitle}
          title={onTitle ? "Press for another question" : undefined}
        >
          <AnimatedWords text={title} key={title} />
        </h1>
        {onTitle && (
          <button type="button" className="sr-only" onClick={onTitle}>
            {"Ask a different question"}
          </button>
        )}
        {hint && (
          <p className="light-in mt-5 max-w-[34rem] text-[15px] leading-relaxed text-mute">
            {hint}
          </p>
        )}
        <div
          className="light-in"
          style={{
            animationDelay: "900ms",
          }}
        >
          {children}
        </div>
      </div>
    </main>
  );
}
export function PhotoViewer({ urls: urls, grid: grid, onClose: onClose }) {
  let [n, r] = React.useState(0),
    a = React.useRef(null);
  React.useEffect(() => {
    let t = (t) => {
      "Escape" === t.key && onClose();
      "ArrowRight" === t.key && r((t) => (t + 1) % urls.length);
      "ArrowLeft" === t.key && r((t) => (t - 1 + urls.length) % urls.length);
    };
    window.addEventListener("keydown", t);
    return () => window.removeEventListener("keydown", t);
  }, [onClose, urls.length]);
  React.useEffect(() => {
    let e = a.current?.getContext("2d");
    if (e && isImageGrid(grid))
      for (let i = 0; i < 16; i++)
        for (let n = 0; n < 24; n++) {
          e.fillStyle = `#${grid.slice((24 * i + n) * 6, (24 * i + n) * 6 + 6)}`;
          e.fillRect(n, i, 1, 1);
        }
  }, [grid]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Original photo"
      className="rise fixed inset-0 z-40 grid place-items-center overflow-auto bg-[#f7f6f3]/94 px-5 py-16 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 grid size-10 place-items-center rounded-full border border-line bg-white hover:border-ink sm:right-8"
      >
        <Icon name="close" />
      </button>
      <div className="grid w-full max-w-[64rem] gap-6 md:grid-cols-[1fr_16rem] md:items-end">
        <figure className="min-w-0">
          <img
            src={urls[n]}
            alt={`Original photo ${n + 1} of ${urls.length}`}
            className="max-h-[68vh] w-full border border-line bg-white object-contain"
          />
          {urls.length > 1 && (
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                className="pill"
                onClick={() => r((n - 1 + urls.length) % urls.length)}
              >
                {"Previous"}
              </button>
              <span className="label">
                {n + 1}
                {" / "}
                {urls.length}
              </span>
              <button
                type="button"
                className="pill"
                onClick={() => r((n + 1) % urls.length)}
              >
                {"Next"}
              </button>
            </div>
          )}
        </figure>
        <aside>
          {isImageGrid(grid) && (
            <React.Fragment>
              <p className="label mb-2">{"What the museum keeps"}</p>
              <canvas
                ref={a}
                width={24}
                height={16}
                role="img"
                aria-label="The 24 by 16 colour map kept from your photos"
                className="w-full border border-line"
                style={{
                  imageRendering: "pixelated",
                  aspectRatio: "24 / 16",
                }}
              />
            </React.Fragment>
          )}
          <p className="mt-3 text-[13px] leading-relaxed text-mute">
            {
              "The original stays on this device and is gone when you close the page. Only the colour map is saved."
            }
          </p>
        </aside>
      </div>
    </div>
  );
}
export function SoundPreview({ memory: memory }) {
  let t = React.useRef(null),
    i = React.useRef(null),
    [n, r] = React.useState(false),
    [a, s] = React.useState(false);
  async function c() {
    if (t.current) {
      i.current && clearTimeout(i.current);
      let e = t.current;
      t.current = null;
      r(false);
      e.close();
      return;
    }
    try {
      let n = new AudioContext();
      if (((t.current = n), await n.resume(), t.current !== n)) return;
      r(true);
      s(false);
      let a = 130.81 * 2 ** ((memorySeed(memory) % 12) / 12),
        o = n.currentTime;
      [1, 1.5, 2, 2.5, 3].forEach((e, t) => {
        let i = o + 0.68 * t,
          r = n.createOscillator(),
          s = n.createGain();
        r.type = 1 === t ? "triangle" : "sine";
        r.frequency.value = a * e;
        r.detune.value = 2.5 * t;
        s.gain.setValueAtTime(0.001, i);
        s.gain.exponentialRampToValueAtTime(0.1 / (t + 1), i + 0.8);
        s.gain.exponentialRampToValueAtTime(0.001, i + 3.1);
        r.connect(s).connect(n.destination);
        r.start(i);
        r.stop(i + 3.15);
      });
      i.current = setTimeout(() => {
        t.current === n && ((t.current = null), r(false), n.close());
      }, 6100);
    } catch {
      let e = t.current;
      t.current = null;
      e && e.close();
      r(false);
      s(true);
    }
  }
  React.useEffect(
    () => () => {
      i.current && clearTimeout(i.current);
      t.current && t.current.close();
    },
    [],
  );
  return (
    <button
      type="button"
      aria-pressed={n}
      onClick={() => void c()}
      className="inline-flex items-center gap-2 text-[13px] text-mute transition-colors hover:text-ink"
    >
      <Icon name={n ? "sound" : "mute"} />
      {a ? "Audio unavailable, retry" : n ? "Stop sound" : "Hear it"}
    </button>
  );
}
export function MediumPicker({ value: value, onChange: onChange }) {
  return (
    <div role="radiogroup" aria-label="Medium" className="flex flex-wrap gap-2">
      {DIARY_MEDIA.map((i) => (
        <button
          type="button"
          role="radio"
          aria-checked={value === i}
          onClick={() => onChange(i)}
          className={`pill ${value === i ? "pill-on" : ""}`}
          key={i}
        >
          {MEDIA[i].label}
        </button>
      ))}
    </div>
  );
}
export function DiscPlayer({
  memory: memory,
  index: index,
  onPlay: onPlay,
  onEject: onEject,
}) {
  let r = parseExtra(memory.extra),
    a = r.tracks ?? [];
  return (
    <div className="mt-4 border-t border-line pt-4">
      {r.note && (
        <p className="font-hand text-[1.3rem] leading-tight text-ink/80">
          {r.note}
        </p>
      )}
      {a.length > 0 ? (
        <ol className="mt-3 divide-y divide-line border-y border-line text-sm">
          {a.map((e, n) => (
            <li key={`${e}${n}`}>
              <button
                type="button"
                onClick={() => onPlay(n)}
                aria-current={index === n}
                className={`flex w-full items-center gap-3 py-2 text-left hover:text-cobalt ${index === n ? "text-cobalt" : ""}`}
              >
                <span className="label w-5">{index === n ? "▶" : n + 1}</span>
                <span className="truncate">{e}</span>
              </button>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-2 text-sm text-mute">{"This disc is blank."}</p>
      )}
      {a.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {null === index ? (
            <button
              type="button"
              className="pill pill-on"
              onClick={() => onPlay(0)}
            >
              {"Insert in the player"}
            </button>
          ) : (
            <React.Fragment>
              <button
                type="button"
                className="pill"
                onClick={() => onPlay((index + 1) % a.length)}
              >
                {"Next track"}
              </button>
              <button type="button" className="pill" onClick={onEject}>
                {"Eject"}
              </button>
            </React.Fragment>
          )}
        </div>
      )}
    </div>
  );
}
