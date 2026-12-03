// Reconstructed from your published prototype; editable React source.
import { ArchiveImage } from "./ArchiveImage.jsx";
import { AnimatedWords, GoButton, Icon } from "./shared.jsx";
import { CollageStudio } from "./CollageStudio.jsx";
import { parseExtra } from "./../lib/artwork.js";
import { audio } from "./../lib/audio.js";
import * as React from "react";
export let EMOTIONS = [
  "Sad",
  "Tired",
  "Hungry",
  "Overwhelmed",
  "Happy",
  "Romantic",
  "In love",
  "Enthusiastic",
  "Hopeful",
  "Anxious",
  "Confused",
  "Angry",
  "Calm",
  "Grateful",
  "Lonely",
  "Nostalgic",
  "Proud",
];
export let ACTIVITIES = [
  {
    id: "pottery",
    number: "01",
    title: "Repair pottery",
    description: "Bring the pieces together, one golden seam at a time.",
    tags: ["Sad", "Hopeful", "Overwhelmed", "Angry"],
  },
  {
    id: "meal",
    number: "02",
    title: "Make a little meal",
    description:
      "Gather ingredients, stir slowly, and make something comforting.",
    tags: ["Tired", "Hungry", "Overwhelmed"],
  },
  {
    id: "scrapbook",
    number: "03",
    title: "Make a scrapbook",
    description: "Collect the little details in a page made entirely by you.",
    tags: [
      "Happy",
      "Romantic",
      "In love",
      "Enthusiastic",
      "Nostalgic",
      "Lonely",
    ],
  },
];
export let DIARY_COLOURS = [
  "Carrot",
  "Tomato",
  "Mushroom",
  "Greens",
  "Noodles",
  "Egg",
];
export let SEAM_COLOURS = {
  Carrot: "#dd884f",
  Tomato: "#ce6654",
  Mushroom: "#d6c0a0",
  Greens: "#829d6d",
  Noodles: "#e7cf8d",
  Egg: "#f7eac7",
};
export let INGREDIENTS = [
  "M 102 145 L 196 139 L 218 199 L 174 248 L 122 221 Z",
  "M 196 139 L 294 139 L 276 198 L 218 199 Z",
  "M 294 139 L 398 145 L 379 221 L 327 248 L 276 198 Z",
  "M 174 248 L 218 199 L 276 198 L 327 248 Q 300 283 250 286 Q 199 283 174 248 Z",
];
export let POTTERY_SHARDS = [
  [-75, -52],
  [0, -78],
  [75, -52],
  [0, 72],
];
export function PotteryActivity({
  joined: joined,
  setJoined: setJoined,
  seam: seam,
  setSeam: setSeam,
}) {
  let [r, a] = React.useState(() =>
      POTTERY_SHARDS.map((t, i) => (joined.includes(i) ? [0, 0] : t)),
    ),
    [s, c] = React.useState(null);
  function u() {
    if (!s) return;
    let [i, n] = r[s.index];
    35 > Math.hypot(i, n) &&
      (setJoined([...new Set([...joined, s.index])]),
      a((e) => e.map((e, t) => (t === s.index ? [0, 0] : e))),
      audio.sfx("ceramic", 0.5));
    c(null);
  }
  return (
    <React.Fragment>
      <div className="relative mx-auto w-full max-w-[38rem]">
        <svg
          viewBox="0 0 500 360"
          className="w-full touch-none"
          aria-label="Broken bowl. Drag each ceramic fragment into the outline, or use the fit next fragment button."
          onPointerMove={function (e) {
            if (!s) return;
            let t = e.currentTarget.getBoundingClientRect(),
              i = ((e.clientX - s.x) * 500) / t.width,
              n = ((e.clientY - s.y) * 360) / t.height;
            a((e) =>
              e.map((e, t) => (t === s.index ? [s.ox + i, s.oy + n] : e)),
            );
          }}
          onPointerUp={u}
          onPointerCancel={u}
        >
          <ellipse
            cx="250"
            cy="305"
            rx="152"
            ry="17"
            fill="#514338"
            opacity=".09"
          />
          <path
            d="M102 145 Q250 126 398 145 L379 221 Q344 282 250 286 Q156 282 122 221 Z"
            fill="#e4ded1"
            stroke="#c8bfb1"
            strokeWidth="2"
            strokeDasharray="5 7"
          />
          {INGREDIENTS.map((t, n) => (
            <path
              d={t}
              transform={`translate(${r[n][0]} ${r[n][1]})`}
              fill={["#eee8dc", "#faf6ed", "#e6ded0", "#f4eee3"][n]}
              stroke={joined.includes(n) ? seam : "#bfb4a4"}
              strokeWidth={joined.includes(n) ? 3 : 2}
              strokeLinejoin="round"
              className={
                joined.includes(n) ? "" : "cursor-grab active:cursor-grabbing"
              }
              onPointerDown={(t) => {
                joined.includes(n) ||
                  (t.currentTarget.ownerSVGElement?.setPointerCapture(
                    t.pointerId,
                  ),
                  c({
                    index: n,
                    x: t.clientX,
                    y: t.clientY,
                    ox: r[n][0],
                    oy: r[n][1],
                  }));
              }}
              key={t}
            />
          ))}
          <path
            d="M102 145 Q250 125 398 145"
            fill="none"
            stroke="#c6baa9"
            strokeWidth="3"
            opacity={4 === joined.length ? 1 : 0.35}
          />
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          className="pill"
          onClick={function () {
            let i = [0, 1, 2, 3].find((t) => !joined.includes(t));
            undefined !== i &&
              (setJoined([...joined, i]),
              a((e) => e.map((e, t) => (t === i ? [0, 0] : e))),
              audio.sfx("ceramic", 0.5));
          }}
          disabled={4 === joined.length}
        >
          {"Fit next fragment"}
        </button>
        <button
          type="button"
          className="pill"
          onClick={() => {
            setJoined([]);
            a(POTTERY_SHARDS);
            audio.sfx("shatter", 0.45);
          }}
          disabled={!joined.length}
        >
          {"Break apart"}
        </button>
        <span className="text-xs text-[#78736a]">
          {joined.length}
          {" of 4 pieces joined"}
        </span>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <span className="mr-2 text-xs uppercase tracking-[.12em] text-[#78736a]">
          {"Seam colour"}
        </span>
        {["#bd9454", "#cf817f", "#6e8a85", "#8a88a6"].map((e) => (
          <button
            type="button"
            aria-label={`Seam colour ${e}`}
            aria-pressed={seam === e}
            onClick={() => setSeam(e)}
            className={`size-7 rounded-full border-2 ${seam === e ? "border-[#332d28]" : "border-white"}`}
            style={{
              backgroundColor: e,
            }}
            key={e}
          />
        ))}
      </div>
    </React.Fragment>
  );
}
export function CookingActivity({
  selected: selected,
  setSelected: setSelected,
  stirs: stirs,
  setStirs: setStirs,
}) {
  function r(i) {
    selected.includes(i) ||
      (setSelected([...selected, i]), audio.sfx("drip", 0.4));
  }
  return (
    <React.Fragment>
      <div
        className="mx-auto w-full max-w-[36rem]"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          let t = e.dataTransfer.getData("text/plain");
          DIARY_COLOURS.includes(t) && r(t);
        }}
      >
        <svg
          viewBox="0 0 500 300"
          className="w-full touch-none"
          aria-label="Cooking pot. Drag ingredients here, then drag across the pot to stir."
          onPointerMove={(t) => {
            t.buttons && selected.length && setStirs(Math.min(999, stirs + 1));
          }}
        >
          <ellipse
            cx="250"
            cy="272"
            rx="145"
            ry="15"
            fill="#514338"
            opacity=".09"
          />
          {selected.length > 0 && (
            <g
              fill="none"
              stroke="#b6b0a4"
              strokeWidth="3"
              strokeLinecap="round"
              opacity=".6"
            >
              <path d="M205 80 Q190 61 207 39" />
              <path d="M250 76 Q237 55 254 28" />
              <path d="M296 80 Q281 61 298 39" />
            </g>
          )}
          <path
            d="M109 144 Q76 137 82 182 Q85 202 117 198 M391 144 Q424 137 418 182 Q415 202 383 198"
            fill="none"
            stroke="#686d65"
            strokeWidth="13"
          />
          <path
            d="M112 143 L128 225 Q134 258 250 261 Q366 258 372 225 L388 143 Z"
            fill="#7b8980"
            stroke="#536158"
            strokeWidth="3"
          />
          <ellipse cx="250" cy="144" rx="138" ry="34" fill="#55645c" />
          <ellipse cx="250" cy="144" rx="125" ry="26" fill="#d8b58d" />
          {selected.map((e, t) => (
            <ellipse
              cx={190 + (t % 3) * 58}
              cy={138 + 16 * Math.floor(t / 3)}
              rx="18"
              ry="8"
              fill={SEAM_COLOURS[e]}
              transform={`rotate(${(2 * stirs + 35 * t) % 360} ${190 + (t % 3) * 58} ${138 + 16 * Math.floor(t / 3)})`}
              key={e}
            />
          ))}
          <path
            d={`M${275 + 15 * Math.sin(stirs / 10)} 141 L${355 + 15 * Math.sin(stirs / 10)} 66`}
            stroke="#a27d5c"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <p className="text-center text-xs text-[#78736a]">
        {"Drag ingredients into the pot or tap to add them."}
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {DIARY_COLOURS.map((t) => (
          <button
            draggable={true}
            type="button"
            onDragStart={(e) => e.dataTransfer.setData("text/plain", t)}
            onClick={() => r(t)}
            className={`pill ${selected.includes(t) ? "pill-on" : ""}`}
            aria-pressed={selected.includes(t)}
            key={t}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-5 text-center">
        <button
          type="button"
          className="pill"
          disabled={!selected.length}
          onClick={() => {
            setStirs(Math.min(999, stirs + 8));
            audio.sfx("drip", 0.4);
          }}
        >
          {"Stir the pot"}
        </button>
        <span className="ml-3 text-xs text-[#78736a]">
          {stirs ? "Made with care" : "Drag the spoon or stir"}
        </span>
      </div>
    </React.Fragment>
  );
}
export function DiaryEntry({
  onClose: onClose,
  onPlace: onPlace,
  initial: initial,
}) {
  let initialExtra = parseExtra(initial?.extra),
    [stage, setStage] = React.useState(initial ? "workspace" : "feelings"),
    [emotions, setEmotions] = React.useState(initialExtra.emotions ?? []),
    [context, setContext] = React.useState(initial?.story ?? ""),
    [activity, setActivity] = React.useState(
      initialExtra.activity ?? "pottery",
    ),
    [joinedFragments, setJoinedFragments] = React.useState(
      initialExtra.fragments ?? [],
    ),
    [seamColour, setSeamColour] = React.useState(
      initialExtra.seams ?? "#bd9454",
    ),
    [coverColour, setCoverColour] = React.useState(
      initialExtra.cover ?? "#e8c6b7",
    ),
    [ingredients, setIngredients] = React.useState(
      initialExtra.ingredients ?? [],
    ),
    [stirs, setStirs] = React.useState(initialExtra.stirs ?? 0),
    [picture, setPicture] = React.useState(initial?.picture ?? null),
    [title, setTitle] = React.useState(
      initial ? `${initial.title} — revisited`.slice(0, 72) : "",
    ),
    [note, setNote] = React.useState(initial?.story ?? ""),
    [creationCount, setCreationCount] = React.useState(0),
    [entryId] = React.useState(
      () => initialExtra.entryId ?? crypto.randomUUID(),
    ),
    [exhibition] = React.useState(
      () =>
        initial?.exhibition ||
        `Diary · ${new Date().toLocaleString("en", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })}`,
    ),
    suggestedActivities = ACTIVITIES.filter(
      (e) =>
        e.tags.some((e) => emotions.includes(e)) ||
        ("scrapbook" === e.id && /date|love|romanc/i.test(context)),
    );
  if ("workspace" === stage && "scrapbook" === activity)
    return (
      <CollageStudio
        story={context}
        photos={[]}
        fragments={initial?.picture ? [initial.picture] : undefined}
        defaultTitle={title || "A page to remember"}
        onClose={() => setStage("choose")}
        onFinish={(e) => {
          setTitle(e.title);
          setPicture(e.picture);
          setNote(context);
          setStage("finish");
        }}
      />
    );
  let introStage =
    "feelings" === stage || "context" === stage || "choose" === stage;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="A new diary entry"
      className={`fixed inset-0 z-40 overflow-y-auto text-[#272923] ${introStage ? "entry-wash" : "bg-[#f5f3ee]"}`}
    >
      <header
        className={`flex items-center justify-between px-5 py-5 sm:px-10 ${introStage ? "" : "border-b border-[#dedbd3]"}`}
      >
        <button
          type="button"
          onClick={onClose}
          className="text-[20px] font-semibold tracking-[-.06em]"
        >
          {"Seo"}
          <span className="ml-3 font-mono text-[10px] font-normal tracking-[.12em] text-[#9a987e]">
            {"YOUR DIARY, IN SPACE"}
          </span>
        </button>
        <button type="button" onClick={onClose} className="navlink">
          {"Back to the museum"}
        </button>
      </header>
      <main className="mx-auto max-w-[1240px] px-5 py-10 sm:px-10 sm:py-14">
        <div className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.17em] text-[#8b8b7c]">
          <span className="h-px w-8 bg-[#a9a996]" />{" "}
          {initial ? "Revisiting a memory" : "A little space for you"}{" "}
          <span className="ml-auto">
            {"feelings" === stage
              ? "01"
              : "context" === stage
                ? "02"
                : "choose" === stage
                  ? "03"
                  : "workspace" === stage
                    ? "04"
                    : "05"}{" "}
            {"/ 05"}
          </span>
        </div>
        {("feelings" === stage ||
          "context" === stage ||
          "choose" === stage) && (
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[.16em] text-[#8c9277]">
                {"feelings" === stage
                  ? "The check-in"
                  : "context" === stage
                    ? "A little context"
                    : "Your creative practice"}
              </p>
              <h1 className="question max-w-[48rem]">
                <AnimatedWords
                  text={
                    "feelings" === stage
                      ? "How are you feeling today?"
                      : "context" === stage
                        ? "What happened today?"
                        : creationCount
                          ? "Make something else?"
                          : "A place to begin."
                  }
                  key={stage + String(creationCount)}
                />
              </h1>
              <p className="mt-6 max-w-sm text-[15px] leading-7 text-[#777a70]">
                {"feelings" === stage
                  ? "There is room for all of it. Choose as many feelings as you like, even the ones that seem to contradict each other."
                  : "context" === stage
                    ? "A little detail, a big moment, or nothing at all. This is yours to share as much or as little as you wish."
                    : "These are gentle suggestions, not instructions. Choose whatever feels right, or simply return to your museum."}
              </p>
            </div>
            <div className="lg:pt-4">
              {"feelings" === stage && (
                <React.Fragment>
                  <p className="mb-4 text-xs uppercase tracking-[.14em] text-[#85877c]">
                    {"Select all that resonate"}
                  </p>
                  <div
                    className="flex flex-wrap items-baseline gap-x-7 gap-y-3"
                    role="group"
                    aria-label="Feelings"
                  >
                    {EMOTIONS.map((e, t) => (
                      <button
                        type="button"
                        aria-pressed={emotions.includes(e)}
                        onClick={() => {
                          audio.note((3 * t) % 10);
                          setEmotions((t) =>
                            t.includes(e)
                              ? t.filter((t) => t !== e)
                              : [...t, e],
                          );
                        }}
                        className="feel"
                        style={{
                          fontSize: `${[1.6, 2.3, 1.8, 2.9, 2.1, 2.5][t % 6]}rem`,
                        }}
                        key={e}
                      >
                        {e}
                      </button>
                    ))}
                  </div>
                  <div className="mt-10">
                    <GoButton onClick={() => setStage("context")}>
                      {"Continue"}
                    </GoButton>
                  </div>
                </React.Fragment>
              )}
              {"context" === stage && (
                <React.Fragment>
                  <label
                    htmlFor="diary-context"
                    className="text-xs uppercase tracking-[.14em] text-[#85877c]"
                  >
                    {"Your day, in your own words · optional"}
                  </label>
                  <textarea
                    id="diary-context"
                    value={context}
                    onChange={(e) => {
                      setContext(e.target.value);
                      setNote(e.target.value);
                    }}
                    maxLength={1600}
                    rows={3}
                    placeholder="Today felt like…"
                    className="answer mt-4"
                  />
                  <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-3">
                    <GoButton onClick={() => setStage("choose")}>
                      {context ? "Find an activity" : "Skip for now"}
                    </GoButton>
                    <GoButton quiet={true} onClick={() => setStage("feelings")}>
                      {"Back"}
                    </GoButton>
                  </div>
                </React.Fragment>
              )}
              {"choose" === stage && (
                <React.Fragment>
                  <p className="mb-4 text-xs uppercase tracking-[.14em] text-[#85877c]">
                    {creationCount
                      ? `${creationCount} creation${1 === creationCount ? "" : "s"} in this entry`
                      : "Choose any activity"}
                  </p>
                  <div className="divide-y divide-[#dedbd3] border-y border-[#dedbd3]">
                    {[...ACTIVITIES]
                      .sort(
                        (e, t) =>
                          Number(suggestedActivities.includes(t)) -
                          Number(suggestedActivities.includes(e)),
                      )
                      .map((e) => (
                        <button
                          type="button"
                          onClick={() => {
                            setActivity(e.id);
                            setTitle("");
                            setPicture(null);
                            setJoinedFragments([]);
                            setIngredients([]);
                            setStirs(0);
                            setStage("workspace");
                          }}
                          className="group flex w-full items-center gap-5 py-6 text-left"
                          key={e.id}
                        >
                          <span className="self-start pt-1 font-mono text-xs text-[#9da394]">
                            {e.number}
                          </span>
                          <span className="flex-1">
                            <span className="block text-[1.65rem] font-medium tracking-[-.04em] group-hover:text-[#6a8060]">
                              {e.title}
                            </span>
                            <span className="mt-1 block text-sm leading-6 text-[#85877c]">
                              {e.description}
                            </span>
                            {suggestedActivities.includes(e) && (
                              <span className="mt-2 inline-block rounded-full bg-[#e4e9dc] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#697b62]">
                                {"Suggested for you"}
                              </span>
                            )}
                          </span>
                          <span className="text-xl text-[#8c9277]">{"↗"}</span>
                        </button>
                      ))}
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-3">
                    <GoButton quiet={true} onClick={() => setStage("context")}>
                      {"Back"}
                    </GoButton>
                    <GoButton quiet={true} onClick={onClose}>
                      {creationCount ? "See your museum" : "Maybe another time"}
                    </GoButton>
                  </div>
                </React.Fragment>
              )}
            </div>
          </div>
        )}
        {"workspace" === stage && (
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="text-xs uppercase tracking-[.16em] text-[#8c9277]">
                {"The "}
                {"pottery" === activity ? "pottery" : "kitchen"}
                {" studio"}
              </p>
              <h1 className="mt-4 text-[clamp(3rem,5vw,5rem)] leading-[.98] font-medium tracking-[-.065em]">
                {"pottery" === activity
                  ? "A little at a time."
                  : "Something comforting."}
              </h1>
              <p className="mt-6 max-w-sm text-[15px] leading-7 text-[#777a70]">
                {"pottery" === activity
                  ? "Drag the fragments towards the bowl to fit them together. Choose a seam that makes the repair your own."
                  : "Choose what goes in. Drag your ingredients to the pot, then stir as long as you like."}
              </p>
              <button
                type="button"
                className="pill mt-8"
                onClick={() => setStage("choose")}
              >
                {"← Choose another activity"}
              </button>
            </div>
            <div className="rounded-[2px] border border-[#e1ddd3] bg-[#ebe9e1] px-5 py-8 sm:px-10">
              {"pottery" === activity ? (
                <PotteryActivity
                  joined={joinedFragments}
                  setJoined={setJoinedFragments}
                  seam={seamColour}
                  setSeam={setSeamColour}
                />
              ) : (
                <CookingActivity
                  selected={ingredients}
                  setSelected={setIngredients}
                  stirs={stirs}
                  setStirs={setStirs}
                />
              )}
              <div className="mt-9 border-t border-[#d6d4ca] pt-6 text-center">
                <button
                  type="button"
                  className="rounded-full bg-[#303b30] px-7 py-4 text-sm text-white hover:bg-[#53654f]"
                  onClick={() => {
                    setNote(context);
                    setStage("finish");
                  }}
                >
                  {"Personalise your "}
                  {"pottery" === activity ? "bowl" : "meal"}{" "}
                  <span className="ml-5">{"→"}</span>
                </button>
              </div>
            </div>
          </div>
        )}
        {"finish" === stage && (
          <div className="grid gap-10 lg:grid-cols-[.8fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[.16em] text-[#8c9277]">
                {"The finishing touches"}
              </p>
              <h1 className="mt-4 text-[clamp(3rem,5vw,5rem)] leading-[.98] font-medium tracking-[-.065em]">
                {"Give it a place in your story."}
              </h1>
              <p className="mt-6 max-w-sm text-[15px] leading-7 text-[#777a70]">
                {
                  "Name your creation and leave a note for your future self. You can make another piece for this same entry afterwards."
                }
              </p>
            </div>
            <div className="border border-[#e1ddd3] bg-[#fbfaf7] p-6 sm:p-9">
              <label
                className="block text-xs uppercase tracking-[.14em] text-[#85877c]"
                htmlFor="diary-title"
              >
                {"Title"}
              </label>
              <input
                id="diary-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={72}
                placeholder="Give this piece a name"
                className="mt-3 w-full border-b border-[#d8d7cd] bg-transparent py-3 text-2xl tracking-[-.04em] outline-none focus:border-[#78866e]"
              />
              {"scrapbook" === activity && (
                <div className="mt-7">
                  <p className="text-xs uppercase tracking-[.14em] text-[#85877c]">
                    {"Cover colour"}
                  </p>
                  <div className="mt-3 flex gap-2">
                    {["#e8c6b7", "#c7d3bf", "#d5c9df", "#e6d7b7"].map((e) => (
                      <button
                        type="button"
                        aria-label={`Cover colour ${e}`}
                        aria-pressed={coverColour === e}
                        onClick={() => setCoverColour(e)}
                        className={`size-8 rounded-full border-2 ${coverColour === e ? "border-[#303b30]" : "border-white"}`}
                        style={{
                          backgroundColor: e,
                        }}
                        key={e}
                      />
                    ))}
                  </div>
                </div>
              )}
              <label
                className="mt-8 block text-xs uppercase tracking-[.14em] text-[#85877c]"
                htmlFor="diary-note"
              >
                {"A note for the plaque · optional"}
              </label>
              <textarea
                id="diary-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={1600}
                rows={4}
                placeholder="What would you like to remember?"
                className="mt-3 w-full resize-none border border-[#e1ddd3] bg-[#f8f7f2] p-4 text-base leading-relaxed outline-none focus:border-[#78866e]"
              />
              <p className="mt-4 text-xs leading-5 text-[#898b7d]">
                {emotions.length
                  ? emotions.join(" · ")
                  : "No feelings selected"}
                <br />
                {exhibition}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="pill"
                  onClick={() => setStage("workspace")}
                >
                  {"← Back"}
                </button>
                <button
                  type="button"
                  className="rounded-full bg-[#303b30] px-6 py-3 text-sm text-white hover:bg-[#53654f]"
                  onClick={function () {
                    let e =
                        title.trim() ||
                        ("pottery" === activity
                          ? "A little more whole"
                          : "meal" === activity
                            ? "Something comforting"
                            : "A page to remember"),
                      i = JSON.stringify({
                        activity: activity,
                        entryId: entryId,
                        emotions: emotions,
                        cover: coverColour,
                        seams: seamColour,
                        fragments: joinedFragments,
                        ingredients: ingredients,
                        stirs: stirs,
                      });
                    onPlace({
                      title: e,
                      story: note.trim() || context.trim() || e,
                      medium:
                        "pottery" === activity
                          ? "cup"
                          : "meal" === activity
                            ? "food"
                            : "collage",
                      exhibition: exhibition,
                      extra: i,
                      picture: "scrapbook" === activity ? picture : null,
                    });
                    setCreationCount((e) => e + 1);
                    setStage("choose");
                    setTitle("");
                  }}
                >
                  {"Place in my museum "}
                  <span className="ml-5">{"→"}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
export function ExhibitViewer({
  memory: memory,
  onClose: onClose,
  onRevisit: onRevisit,
}) {
  let n = parseExtra(memory.extra),
    [r, a] = React.useState(0),
    [s, c] = React.useState(n.fragments ?? []),
    [h, u] = React.useState(n.seams ?? "#bd9454"),
    [d, p] = React.useState(n.ingredients ?? []),
    [f, m] = React.useState(n.stirs ?? 0);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${memory.title}`}
      className="fixed inset-0 z-40 overflow-auto bg-[#f5f3ee] p-5 text-[#272923] sm:p-10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex justify-between">
          <p className="text-xs uppercase tracking-[.16em] text-[#8c9277]">
            {"From your museum"}
          </p>
          <button type="button" className="pill" onClick={onClose}>
            {"Close "}
            <Icon name="close" />
          </button>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div className="grid min-h-[24rem] place-items-center bg-[#eae8df] p-5">
            {"scrapbook" === n.activity && memory.picture ? (
              <div className="w-full text-center">
                {0 === r ? (
                  <button
                    type="button"
                    onClick={() => a(1)}
                    className="mx-auto flex aspect-[4/3] w-4/5 flex-col items-center justify-center border-[12px] border-[#b88279] p-6 shadow-xl"
                    style={{
                      backgroundColor: n.cover ?? "#e8c6b7",
                    }}
                  >
                    <span className="text-xs uppercase tracking-[.2em]">
                      {"A scrapbook"}
                    </span>
                    <span className="mt-4 text-3xl font-medium tracking-[-.04em]">
                      {memory.title}
                    </span>
                    <span className="mt-5 text-xs">{"Open the cover →"}</span>
                  </button>
                ) : (
                  <ArchiveImage
                    src={memory.picture}
                    alt={`A page from ${memory.title}`}
                    width={960}
                    height={640}
                    unoptimized={true}
                    className="h-auto w-full shadow-xl"
                  />
                )}
                <button
                  type="button"
                  className="pill mt-5"
                  onClick={() => a(+!r)}
                >
                  {r ? "← Close cover" : "Turn the page →"}
                </button>
              </div>
            ) : "pottery" === n.activity ? (
              <PotteryActivity joined={s} setJoined={c} seam={h} setSeam={u} />
            ) : (
              <div className="w-full">
                <CookingActivity
                  selected={d}
                  setSelected={p}
                  stirs={f}
                  setStirs={m}
                />
              </div>
            )}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[.16em] text-[#8c9277]">
              {memory.exhibition || "A moment kept"}
            </p>
            <h2 className="mt-4 text-5xl font-medium tracking-[-.06em]">
              {memory.title}
            </h2>
            <p className="mt-6 whitespace-pre-wrap text-lg leading-8 text-[#666b60]">
              {memory.story}
            </p>
            <p className="mt-6 text-xs text-[#8a8d80]">
              {n.emotions?.join(" · ")}
            </p>
            <button
              type="button"
              onClick={onRevisit}
              className="mt-8 rounded-full bg-[#303b30] px-6 py-4 text-sm text-white"
            >
              {"Reimagine a copy "}
              <span className="ml-4">{"→"}</span>
            </button>
            <p className="mt-3 text-xs text-[#898b7d]">
              {"Your original stays just as it is."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
