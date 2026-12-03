import { exportArchive } from "./lib/archive.js";
// Reconstructed from your published prototype; editable React source.
import { DiaryEntry, ExhibitViewer } from "./components/DiaryEntry.jsx";
import { CollageStudio } from "./components/CollageStudio.jsx";
import { SculptureStudio } from "./components/SculptureStudio.jsx";
import { MusicStudio } from "./components/MusicStudio.jsx";
import { Deleter } from "./components/Deleter.jsx";
import { SceneTransition } from "./components/SceneTransition.jsx";
import {
  Icon,
  AnimatedWords,
  GoButton,
  PromptStep,
  MediumPicker,
  SoundPreview,
  DiscPlayer,
  PhotoViewer,
} from "./components/shared.jsx";
import { MuseumScene } from "./museum/MuseumScene.jsx";
import { savePayload } from "./lib/savePayload.js";
import { audio, SOUND_MOODS } from "./lib/audio.js";
import { archiveRequest } from "./lib/archive.js";
import {
  paletteGrid,
  PEDESTAL_MEDIA,
  imageToGrid,
  parseExtra,
  memorySeed,
  paintArtwork,
  MEDIA,
} from "./lib/artwork.js";
import {
  DIARY_PROMPTS,
  adjustColour,
  EXAMPLE_WORKS,
  colourHue,
  REVEAL_STEPS,
  hslToHex,
  INTERACTION_HINTS,
  titleFromStory,
} from "./data/collection.js";
import * as React from "react";
export function App() {
  let [step, setStep] = React.useState("explore"),
    [diaryOpen, setDiaryOpen] = React.useState(false),
    [introDismissed, setIntroDismissed] = React.useState(false),
    [diaryInitial, setDiaryInitial] = React.useState(),
    [exhibit, setExhibit] = React.useState(null),
    [theme, setTheme] = React.useState("light"),
    [appearanceOpen, setAppearanceOpen] = React.useState(false),
    [directoryOpen, setDirectoryOpen] = React.useState(false),
    [story, setStory] = React.useState(""),
    [prompt, setPrompt] = React.useState(DIARY_PROMPTS[2].q),
    [colour, setColour] = React.useState(null),
    [reimagineSeed, setReimagineSeed] = React.useState({}),
    [photos, setPhotos] = React.useState([]),
    [photoLayout, setPhotoLayout] = React.useState("collage"),
    [originalPhotos, setOriginalPhotos] = React.useState({}),
    [photoViewer, setPhotoViewer] = React.useState(null),
    objectUrls = React.useRef(new Set()),
    compiledGrid = React.useMemo(
      () =>
        (function (e, t) {
          let i = e.length;
          if (!i) return null;
          if (1 === i) return e[0];
          let n = (e, t, i, n) =>
              parseInt(
                e.slice((24 * i + t) * 6 + 2 * n, (24 * i + t) * 6 + 2 * n + 2),
                16,
              ),
            r = "";
          for (let a = 0; a < 16; a++)
            for (let s = 0; s < 24; s++)
              for (let o = 0; o < 3; o++) {
                let l;
                if ("blend" === t)
                  l = e.reduce((e, t) => e + n(t, s, a, o), 0) / i;
                else if (4 === i)
                  l = n(
                    e[2 * (a >= 8) + +(s >= 12)],
                    (s % 12) * 2,
                    (a % 8) * 2,
                    o,
                  );
                else {
                  let t = 24 / i,
                    r = Math.min(i - 1, Math.floor(s / t));
                  l = n(e[r], Math.floor(12 - t / 2 + (s - r * t)), a, o);
                }
                r += Math.round(l).toString(16).padStart(2, "0");
              }
          return r;
        })(
          photos.map((e) => e.grid),
          photoLayout,
        ),
      [photos, photoLayout],
    ),
    imageGrid = React.useMemo(
      () =>
        compiledGrid ??
        (colour
          ? paletteGrid([
              colour,
              adjustColour(colour, 0.45),
              adjustColour(colour, -0.4),
            ])
          : null),
      [compiledGrid, colour],
    ),
    [readingPhotos, setReadingPhotos] = React.useState(false),
    [title, setTitle] = React.useState(""),
    [medium, setMedium] = React.useState("thread"),
    [focusId, setFocusId] = React.useState(null),
    [hoverId, setHoverId] = React.useState(null),
    [archive, setArchive] = React.useState({
      signedIn: true,
      artefacts: [],
      total: 0,
    }),
    [archiveOpen, setArchiveOpen] = React.useState(false),
    [saving, setSaving] = React.useState(false),
    [error, setError] = React.useState(""),
    [pulse, setPulse] = React.useState(0),
    [pointerLocked, setPointerLocked] = React.useState(false),
    [studio, setStudio] = React.useState(null),
    [placedWorks, setPlacedWorks] = React.useState([]),
    [hiddenExamples, setHiddenExamples] = React.useState(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("seo-hidden-examples") || "[]",
        );
        return Array.isArray(saved)
          ? saved.filter((id) => EXAMPLE_WORKS.some((work) => work.id === id))
          : [];
      } catch {
        return [];
      }
    }),
    [deleter, setDeleter] = React.useState(null),
    [playingDisc, setPlayingDisc] = React.useState(null),
    [toast, setToast] = React.useState(""),
    [soundOpen, setSoundOpen] = React.useState(false),
    [volume, setVolume] = React.useState(0.7),
    [muted, setMuted] = React.useState(false),
    [mood, setMood] = React.useState("calm"),
    [deleteConfirm, setDeleteConfirm] = React.useState(null),
    weavingTimer = React.useRef(null),
    toastTimer = React.useRef(null),
    stopTrack = React.useRef(null),
    nextWorkId = React.useRef(0),
    storyInput = React.useRef(null);
  function showToast(e) {
    setToast(e);
    toastTimer.current && clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 5200);
  }
  React.useEffect(() => {
    let e = new AbortController();
    archiveRequest(undefined, 1, e.signal)
      .then(setArchive)
      .catch((error) => {
        if (error.name !== "AbortError") setError(error.message);
      });
    return () => e.abort();
  }, []);
  React.useEffect(() => {
    try {
      localStorage.setItem(
        "seo-hidden-examples",
        JSON.stringify(hiddenExamples),
      );
    } catch {
      /* Archive data remains in IndexedDB when preferences cannot be stored. */
    }
  }, [hiddenExamples]);
  React.useEffect(
    () => () => {
      weavingTimer.current && clearTimeout(weavingTimer.current);
      toastTimer.current && clearTimeout(toastTimer.current);
      stopTrack.current?.();
    },
    [],
  );
  React.useEffect(() => {
    let e = objectUrls.current;
    return () => e.forEach((e) => URL.revokeObjectURL(e));
  }, []);
  React.useEffect(() => {
    let e = () => audio.start();
    window.addEventListener("pointerdown", e, {
      once: true,
    });
    window.addEventListener("keydown", e, {
      once: true,
    });
    return () => {
      window.removeEventListener("pointerdown", e);
      window.removeEventListener("keydown", e);
    };
  }, []);
  React.useEffect(() => {
    "memory" === step &&
      window.matchMedia("(pointer: fine)").matches &&
      storyInput.current?.focus();
  }, [step]);
  React.useEffect(() => {
    let t = (t) => {
      "Escape" !== t.key ||
        studio ||
        diaryOpen ||
        exhibit ||
        (soundOpen
          ? setSoundOpen(false)
          : archiveOpen
            ? setArchiveOpen(false)
            : "explore" === step && focusId && setFocusId(null));
    };
    window.addEventListener("keydown", t);
    return () => window.removeEventListener("keydown", t);
  });
  let archivedWorks = React.useMemo(
      () => [...(archive?.artefacts ?? [])].filter((e) => !e.retired).reverse(),
      [archive],
    ),
    retiredWorks = React.useMemo(
      () => (archive?.artefacts ?? []).filter((e) => e.retired),
      [archive],
    ),
    pieces = React.useMemo(() => {
      let t = [
        ...EXAMPLE_WORKS.filter((e) => !hiddenExamples.includes(e.id)).map(
          (e) => ({
            id: e.id,
            memory: e,
            note: "Collection",
          }),
        ),
        ...archivedWorks.map((e) => ({
          id: `a-${e.id}`,
          memory: e,
        })),
        ...placedWorks.map((e) => ({
          id: e.id,
          memory: e.memory,
        })),
      ];
      ("weaving" === step || "result" === step) &&
        t.push({
          id: "draft",
          memory: {
            title: title,
            story: story.trim(),
            medium: medium,
            imageGrid: imageGrid,
            extra: draftExtra(),
          },
        });
      let i = 0,
        n = 0;
      return t.map((e) => {
        let t;
        return {
          ...e,
          slot: ((t = e.memory.medium), PEDESTAL_MEDIA.includes(t)) ? n++ : i++,
        };
      });
    }, [
      archivedWorks,
      placedWorks,
      hiddenExamples,
      step,
      title,
      story,
      medium,
      imageGrid,
      prompt,
      colour,
    ]),
    focusedWork = React.useMemo(() => {
      let e = focusId ? pieces.find((e) => e.id === focusId) : null;
      return e
        ? {
            id: e.id,
            memory: e.memory,
            artefact: archive?.artefacts.find((t) => `a-${t.id}` === e.id),
            example: e.id.startsWith("ex-"),
            placed: placedWorks.some((t) => t.id === e.id),
          }
        : null;
    }, [focusId, pieces, archive, placedWorks]),
    hoveredWork =
      hoverId && hoverId !== focusId
        ? pieces.find((e) => e.id === hoverId)?.memory
        : null,
    entryFlowActive = "memory" === step || "feel" === step || "image" === step,
    canExplore =
      "explore" === step && !studio && !diaryOpen && !exhibit && !deleter,
    orb = React.useMemo(() => {
      let t = 0;
      for (let e of story) t = (31 * t + e.charCodeAt(0)) % 360;
      let i = Math.min(1, story.length / 140);
      return {
        hue: colour ? colourHue(colour) : story ? t / 360 : 0.6,
        energy:
          "memory" === step ? 0.15 + 0.5 * i : "feel" === step ? 0.55 : 0.7,
      };
    }, [story, step, colour]),
    reveal =
      "memory" === step
        ? REVEAL_STEPS.memory + Math.min(0.08, story.length / 800)
        : REVEAL_STEPS[step];
  React.useEffect(() => {
    let e = (e) => {
        /^(w|a|s|d|ArrowUp|ArrowDown|ArrowLeft|ArrowRight)$/i.test(e.key) &&
          setIntroDismissed(true);
      },
      t = (e) => {
        "CANVAS" === e.target.tagName && setIntroDismissed(true);
      };
    window.addEventListener("keydown", e);
    window.addEventListener("pointerdown", t);
    return () => {
      window.removeEventListener("keydown", e);
      window.removeEventListener("pointerdown", t);
    };
  }, []);
  let lastHueNote = React.useRef(-1);
  function nextPrompt() {
    let e = DIARY_PROMPTS.findIndex((e) => e.q === prompt);
    setPrompt(DIARY_PROMPTS[(e + 1) % DIARY_PROMPTS.length].q);
    setPulse((e) => e + 1);
    audio.note(e + 3);
  }
  function pickColour(e) {
    let t = e.currentTarget.getBoundingClientRect(),
      i = Math.min(0.999, Math.max(0, (e.clientX - t.left) / t.width)),
      n = Math.min(1, Math.max(0, (e.clientY - t.top) / t.height));
    setColour(hslToHex(i, 0.62, 0.8 - 0.38 * n));
    let r = Math.floor(10 * i);
    r !== lastHueNote.current &&
      ((lastHueNote.current = r),
      audio.note((r % 8) + 2 * (n < 0.5)),
      setPulse((e) => e + 1));
  }
  function backToMuseum() {
    setIntroDismissed(true);
    setStory("");
    setColour(null);
    clearPhotos();
    setError("");
    setStep("explore");
    setFocusId(null);
    setStudio(null);
    setDeleter(null);
  }
  function skipToMuseum() {
    setError("");
    setArchiveOpen(false);
    setFocusId(null);
    setStep("explore");
  }
  function clearPhotos(e = false) {
    e ||
      photos.forEach((e) => {
        URL.revokeObjectURL(e.url);
        objectUrls.current.delete(e.url);
      });
    setPhotos([]);
  }
  async function readPhotos(e) {
    let t = [...(e ?? [])].slice(0, Math.max(0, 4 - photos.length));
    if (!t.length) {
      e?.length && setError("Up to four photos can be compiled.");
      return;
    }
    if (t.some((e) => !e.type.startsWith("image/") || e.size > 2e7))
      return void setError("Choose image files under 20 MB.");
    setReadingPhotos(true);
    setError("");
    try {
      let e = await Promise.all(
        t.map(async (e) => ({
          grid: await imageToGrid(e),
          url: URL.createObjectURL(e),
        })),
      );
      e.forEach((e) => objectUrls.current.add(e.url));
      setPhotos((t) => [...t, ...e].slice(0, 4));
    } catch {
      setError("That image could not be read. Try a JPG or PNG.");
    } finally {
      setReadingPhotos(false);
    }
  }
  function continueToColour() {
    setError("");
    setStep("feel");
  }
  function draftExtra() {
    return JSON.stringify({
      prompt: story.trim() ? prompt : undefined,
      cover: colour ?? undefined,
    });
  }
  async function refreshArchive(e = 1) {
    try {
      let t = await archiveRequest(undefined, e);
      setArchive((i) =>
        e > 1 && i?.signedIn && t.signedIn
          ? {
              ...t,
              artefacts: [...i.artefacts, ...t.artefacts],
            }
          : t,
      );
    } catch {
      setError("The archive could not load. Please try again.");
    }
  }
  async function saveDraft() {
    setSaving(true);
    setError("");
    try {
      let { artefact: e } = await archiveRequest(
        savePayload({
          title: title,
          story: story.trim() || title,
          medium: medium,
          imageGrid: imageGrid,
          extra: draftExtra(),
        }),
      );
      await refreshArchive();
      photos.length &&
        setOriginalPhotos((t) => ({
          ...t,
          [`a-${e.id}`]: {
            urls: photos.map((e) => e.url),
            grid: imageGrid,
          },
        }));
      setStory("");
      setColour(null);
      clearPhotos(true);
      setStep("explore");
      setFocusId(`a-${e.id}`);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not save. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }
  async function savePlacedWork(e) {
    let t = placedWorks.find((t) => t.id === e);
    if (!t) return;
    let i = parseExtra(t.memory.extra).entryId,
      n = placedWorks.filter(
        (n) =>
          n.id === e ||
          (i
            ? parseExtra(n.memory.extra).entryId === i
            : t.memory.exhibition &&
              n.memory.exhibition === t.memory.exhibition),
      );
    setSaving(true);
    setError("");
    let r = [];
    try {
      let t = null;
      for (let i of n) {
        let { artefact: n } = await archiveRequest(savePayload(i.memory));
        r.push(i.id);
        (t && i.id !== e) || (t = `a-${n.id}`);
      }
      setPlacedWorks((e) => e.filter((e) => !n.some((t) => t.id === e.id)));
      await refreshArchive();
      setFocusId(t);
      showToast(
        n.length > 1
          ? `${n.length} pieces are now in your archive.`
          : "Kept in your archive.",
      );
    } catch (e) {
      r.length
        ? (setPlacedWorks((e) => e.filter((e) => !r.includes(e.id))),
          await refreshArchive(),
          setFocusId(null),
          showToast(
            "Some pieces were saved. Select an unsaved piece to retry the rest.",
          ))
        : setError(
            e instanceof Error
              ? e.message
              : "Could not save. Please try again.",
          );
    } finally {
      setSaving(false);
    }
  }
  async function restoreWork(e) {
    try {
      await archiveRequest({
        intent: "restore",
        id: String(e),
      });
      await refreshArchive();
      showToast("Back on display.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not restore it.");
    }
  }
  async function retireWork(work) {
    if (!work) throw new Error("Choose a work first.");
    if (work.id.startsWith("a-")) {
      await archiveRequest({ intent: "retire", id: work.id.slice(2) });
    } else {
      await archiveRequest({
        ...savePayload(work.memory),
        retired: true,
        ...(work.id.startsWith("ex-") ? { sourceExampleId: work.id } : {}),
      });
      if (work.id.startsWith("ex-"))
        setHiddenExamples((ids) => [...new Set([...ids, work.id])]);
      else
        setPlacedWorks((works) => works.filter((item) => item.id !== work.id));
    }
    if (playingDisc?.id === work.id) {
      stopTrack.current?.();
      stopTrack.current = null;
      setPlayingDisc(null);
    }
    await refreshArchive();
    setFocusId(null);
    showToast("Kept in your archive, off display.");
  }
  function openDeleter(id = null) {
    setIntroDismissed(true);
    setDirectoryOpen(false);
    setAppearanceOpen(false);
    setSoundOpen(false);
    setArchiveOpen(false);
    setDeleter({ initialId: id });
    setFocusId("prop:deleter");
  }
  async function deleteWork(e) {
    try {
      await archiveRequest({
        intent: "remove",
        id: String(e),
      });
      setDeleteConfirm(null);
      await refreshArchive();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not delete it.");
    }
  }
  function selectWork(i) {
    if (!i) {
      "explore" === step && setFocusId(null);
      return;
    }
    if (i.startsWith("prop:")) {
      if ("explore" !== step) return;
      setArchiveOpen(false);
      setFocusId(i);
      if (i === "prop:deleter") {
        openDeleter();
        return;
      }
      "prop:burner" === i
        ? setStudio("burner")
        : "prop:studio" === i && setStudio("studio");
      return;
    }
    "draft" !== i &&
      "weaving" !== step &&
      "result" !== step &&
      (setArchiveOpen(false), setFocusId(i), setStep("explore"));
  }
  function closeStudio() {
    setStudio(null);
    setFocusId("result" === step ? "draft" : null);
  }
  function openStudio(e) {
    setReimagineSeed({});
    setStudio("music" === e ? "burner" : e);
  }
  function placeCreation(e, i) {
    let n = `mk:${++nextWorkId.current}`;
    setPlacedWorks((t) => [
      ...t,
      {
        id: n,
        memory: e,
      },
    ]);
    setStudio(null);
    setReimagineSeed({});
    setStory("");
    setColour(null);
    clearPhotos(true);
    setStep("explore");
    setFocusId(n);
    audio.sfx("chime", 0.7);
    showToast(i);
  }
  function reimagine(e) {
    if (parseExtra(e.extra).activity) {
      setDiaryInitial(e);
      setExhibit(null);
      setDiaryOpen(true);
      return;
    }
    let t = (function (e) {
      let t;
      if ("sculpture" === e.medium) {
        let t = parseExtra(e.extra).parts ?? [],
          i = [];
        for (let e of t)
          for (let t = 0; t < 2; t++) {
            let t = 0.35 + 0.25 * Math.random();
            i.push({
              ...e,
              k: "shard",
              x: Math.max(
                -0.38,
                Math.min(0.38, e.x + (Math.random() - 0.5) * 0.5),
              ),
              z: Math.max(
                -0.38,
                Math.min(0.38, e.z + (Math.random() - 0.5) * 0.5),
              ),
              sx: e.sx * t,
              sy: e.sy * t,
              sz: e.sz * t,
              ry: 6 * Math.random() - 3,
              rz: 2 * Math.random() - 1,
              t: undefined,
            });
          }
        return {
          parts: i.slice(0, 24),
        };
      }
      let i = document.createElement("canvas");
      i.width = 640;
      i.height = 820;
      let n = i.getContext("2d");
      if (((t = e.medium), PEDESTAL_MEDIA.includes(t))) {
        let t = (memorySeed(e) % 360) | 0,
          i = n.createLinearGradient(0, 0, 640, 820);
        i.addColorStop(0, `hsl(${t} 55% 62%)`);
        i.addColorStop(1, `hsl(${(t + 40) % 360} 50% 80%)`);
        n.fillStyle = i;
        n.fillRect(0, 0, 640, 820);
      } else paintArtwork(n, e, 1, null);
      let r = 820 / 3,
        a = [];
      for (let e = 0; e < 3; e++)
        for (let t = 0; t < 2; t++) {
          let n = document.createElement("canvas");
          n.width = 320;
          n.height = r;
          n.getContext("2d").drawImage(i, 320 * t, e * r, 320, r, 0, 0, 320, r);
          a.push(n.toDataURL("image/jpeg", 0.8));
        }
      return {
        fragments: a,
      };
    })(e);
    setReimagineSeed(t);
    setStory(`From the fragments of “${e.title}”.`);
    setStudio(t.parts ? "sculpture" : "collage");
    showToast(
      "You are making a new piece. The original remains in your museum.",
    );
  }
  React.useEffect(() => {
    if (!entryFlowActive) return;
    let e = (e) => {
      "CANVAS" === e.target.tagName &&
        (setPulse((e) => e + 1), audio.note(Math.floor(8 * Math.random())));
    };
    window.addEventListener("pointerdown", e);
    return () => window.removeEventListener("pointerdown", e);
  }, [entryFlowActive]);
  React.useEffect(() => {
    if ("image" !== step) return;
    let t = (e) => e.preventDefault(),
      i = (e) => {
        e.preventDefault();
        readPhotos(e.dataTransfer?.files ?? null);
      };
    window.addEventListener("dragover", t);
    window.addEventListener("drop", i);
    return () => {
      window.removeEventListener("dragover", t);
      window.removeEventListener("drop", i);
    };
  }, [step, photos.length]);
  let interactionHint =
      "explore" === step && focusedWork
        ? `${INTERACTION_HINTS[focusedWork.memory.medium] ?? ""} Scroll to step closer.`
        : "result" === step
          ? (INTERACTION_HINTS[medium] ?? "")
          : "",
    roomView = canExplore && !focusId;
  return (
    <div className="fixed inset-0 overflow-hidden bg-[#f6f5f2]">
      <MuseumScene
        theme={theme}
        pieces={pieces}
        focusId={focusId}
        reveal={reveal}
        interactive={canExplore}
        introActive={
          !introDismissed && !diaryOpen && !studio && !exhibit && !deleter
        }
        orb={orb}
        pulse={pulse}
        playingId={playingDisc?.id ?? null}
        onSelect={selectWork}
        onHover={setHoverId}
        onLeave={() => {
          "explore" === step && focusId && !studio && setFocusId(null);
        }}
        onLock={setPointerLocked}
        key={theme}
      />
      <header
        className={`museum-header pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-8 ${diaryOpen ? "invisible" : ""}`}
      >
        <button
          type="button"
          onClick={backToMuseum}
          className="pointer-events-auto text-[19px] font-semibold tracking-[-0.05em]"
          aria-label="Seo, back to the museum"
        >
          {"Seo"}
        </button>
        <nav
          aria-label="Account"
          className="pointer-events-auto flex flex-wrap items-center justify-end gap-x-4 gap-y-1 sm:gap-x-6"
        >
          <button
            type="button"
            className="navlink"
            aria-expanded={directoryOpen}
            onClick={() => {
              setDirectoryOpen((e) => !e);
              setAppearanceOpen(false);
              setArchiveOpen(false);
            }}
          >
            {"View works"}
          </button>
          <button
            type="button"
            className="navlink"
            aria-expanded={appearanceOpen}
            onClick={() => {
              setAppearanceOpen((e) => !e);
              setDirectoryOpen(false);
              setArchiveOpen(false);
            }}
          >
            {"My space"}
          </button>
          {entryFlowActive && (
            <button type="button" className="navlink" onClick={skipToMuseum}>
              {"Skip to the museum"}
            </button>
          )}
          <button
            type="button"
            className="navlink"
            aria-expanded={soundOpen}
            onClick={() => {
              audio.start();
              setSoundOpen((e) => !e);
            }}
          >
            {muted ? "Sound off" : "Sound"}
          </button>
          <button
            type="button"
            className="navlink"
            aria-expanded={archiveOpen}
            onClick={() => setArchiveOpen((e) => !e)}
          >
            {"Archive"}
            {archive?.signedIn ? ` (${archive.total})` : ""}
          </button>
          {
            <button
              type="button"
              className="navlink"
              onClick={async () => {
                try {
                  await exportArchive();
                } catch (error) {
                  setError(error.message);
                }
              }}
            >
              Export diary
            </button>
          }
        </nav>
      </header>
      {appearanceOpen && (
        <aside
          aria-label="Museum appearance"
          className="rise absolute top-[72px] right-4 z-30 w-[min(20rem,calc(100%-2rem))] border border-line bg-white/95 p-5 backdrop-blur sm:right-8"
        >
          <p className="label">{"Make it yours"}</p>
          <h2 className="mt-2 text-[1.7rem] leading-none font-medium tracking-[-0.04em]">
            {"Your space"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            {
              "Choose the atmosphere you want to spend time in. This setting lasts for your visit."
            }
          </p>
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Gallery appearance"
          >
            {["light", "warm", "dark"].map((e) => (
              <button
                type="button"
                aria-pressed={theme === e}
                className={`pill capitalize ${theme === e ? "pill-on" : ""}`}
                onClick={() => setTheme(e)}
                key={e}
              >
                {e}
              </button>
            ))}
          </div>
        </aside>
      )}
      {directoryOpen && (
        <aside
          aria-label="Gallery directory"
          className="rise absolute top-[72px] right-4 z-30 max-h-[70vh] w-[min(22rem,calc(100%-2rem))] overflow-auto border border-line bg-white/95 p-5 backdrop-blur sm:right-8"
        >
          <p className="label">{"An alternative to walking"}</p>
          <h2 className="mt-2 text-[1.7rem] leading-none font-medium tracking-[-0.04em]">
            {"Find a work"}
          </h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {pieces
              .filter((e) => "draft" !== e.id)
              .map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 py-3 text-left hover:text-cobalt"
                    onClick={() => {
                      setDirectoryOpen(false);
                      selectWork(e.id);
                    }}
                  >
                    <span>
                      <span className="block text-sm font-medium">
                        {e.memory.title}
                      </span>
                      <span className="text-xs text-mute">
                        {e.memory.exhibition || MEDIA[e.memory.medium].label}
                      </span>
                    </span>
                    <Icon name="arrow" />
                  </button>
                </li>
              ))}
            <li>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 py-3 text-left hover:text-cobalt"
                onClick={() => {
                  setDirectoryOpen(false);
                  selectWork("prop:studio");
                }}
              >
                <span>
                  <span className="block text-sm font-medium">The Studio</span>
                  <span className="text-xs text-mute">
                    Sculpture, collage and music
                  </span>
                </span>
                <Icon name="arrow" />
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 py-3 text-left hover:text-cobalt"
                onClick={() => openDeleter()}
              >
                <span>
                  <span className="block text-sm font-medium">The Deleter</span>
                  <span className="text-xs text-mute">
                    Make room · keep the story
                  </span>
                </span>
                <Icon name="arrow" />
              </button>
            </li>
          </ul>
        </aside>
      )}
      {roomView && !introDismissed && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-end px-6 pt-24 pb-12 sm:px-14 sm:pb-16">
          <div
            aria-hidden="true"
            className="intro-wash pointer-events-none absolute inset-0"
          />
          <div className="pointer-events-auto relative max-w-[54rem]">
            <p className="label light-in mb-4">{"Your living diary"}</p>
            <h1 className="question">
              <AnimatedWords text="Make room for today." />
            </h1>
            <p className="light-in mt-5 max-w-[30rem] text-[15px] leading-relaxed text-mute">
              {
                "A feeling, a memory, a little something made by you. Walk the room with W A S D, or begin."
              }
            </p>
            <div
              className="light-in mt-8 flex flex-wrap gap-x-9 gap-y-3"
              style={{
                animationDelay: "900ms",
              }}
            >
              <GoButton
                onClick={() => {
                  setIntroDismissed(true);
                  setDiaryInitial(undefined);
                  setDiaryOpen(true);
                }}
              >
                {"Begin a diary entry"}
              </GoButton>
              <GoButton quiet={true} onClick={() => setIntroDismissed(true)}>
                {"Just look around"}
              </GoButton>
            </div>
          </div>
        </div>
      )}
      {roomView && introDismissed && (
        <button
          type="button"
          className="navlink absolute bottom-6 left-6 z-10 text-[15px] sm:left-14"
          onClick={() => {
            setIntroDismissed(true);
            setDiaryInitial(undefined);
            setDiaryOpen(true);
          }}
        >
          {"New diary entry"}
        </button>
      )}
      {soundOpen && (
        <aside
          aria-label="Sound"
          className="rise absolute top-[72px] right-4 z-30 w-[min(19rem,calc(100%-2rem))] border border-line bg-white/95 p-5 backdrop-blur sm:right-8"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[1.5rem] leading-none font-medium tracking-[-0.04em]">
              {"Sound"}
            </h2>
            <button
              type="button"
              className={`pill ${muted ? "pill-on" : ""}`}
              aria-pressed={muted}
              onClick={() => {
                audio.setMuted(!muted);
                setMuted(!muted);
              }}
            >
              {muted ? "Muted" : "Mute"}
            </button>
          </div>
          <label className="mt-4 block text-xs text-mute">
            {"Volume"}
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => {
                var t;
                t = Number(e.target.value);
                return void (audio.start(),
                audio.setVolume(t),
                setVolume(t),
                t > 0 && muted && (audio.setMuted(false), setMuted(false)));
              }}
              className="mt-1 w-full accent-[#2f4fe0]"
            />
          </label>
          <p className="label mt-4">{"Mood"}</p>
          <div
            role="radiogroup"
            aria-label="Ambient mood"
            className="mt-2 flex flex-wrap gap-2"
          >
            {Object.keys(SOUND_MOODS).map((e) => (
              <button
                type="button"
                role="radio"
                aria-checked={mood === e}
                className={`pill ${mood === e ? "pill-on" : ""}`}
                onClick={() => {
                  audio.start();
                  audio.setMood(e);
                  setMood(e);
                }}
                key={e}
              >
                {SOUND_MOODS[e].label}
              </button>
            ))}
          </div>
        </aside>
      )}
      {archiveOpen && (
        <aside
          aria-label="My archive"
          className="rise absolute top-[72px] right-4 z-30 max-h-[70vh] w-[min(22rem,calc(100%-2rem))] overflow-auto border border-line bg-white/95 p-5 backdrop-blur sm:right-8"
        >
          <h2 className="text-[1.7rem] leading-none font-medium tracking-[-0.04em]">
            {"My archive"}
          </h2>
          {archivedWorks.length ? (
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {[...archivedWorks].reverse().map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => selectWork(`a-${e.id}`)}
                    className="flex w-full items-center justify-between gap-3 py-3 text-left hover:text-cobalt"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-medium">
                        {e.title}
                      </span>
                      <span className="text-xs text-mute">
                        {e.exhibition
                          ? `${e.exhibition} · `
                          : e.location
                            ? `${e.location} · `
                            : ""}
                        {MEDIA[e.medium].label}
                      </span>
                    </span>
                    <Icon name="arrow" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Nothing on display yet. Tell us about a recent memory and keep it.
            </p>
          )}
          {retiredWorks.length > 0 && (
            <React.Fragment>
              <p className="label mt-6">{"Retired, off the wall"}</p>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {retiredWorks.map((e) => (
                  <li className="py-3" key={e.id}>
                    <p className="truncate text-[15px] font-medium">
                      {e.title}
                    </p>
                    <p className="text-xs text-mute">{MEDIA[e.medium].label}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="pill"
                        onClick={() => void restoreWork(e.id)}
                      >
                        {"Put back on display"}
                      </button>
                      {deleteConfirm === String(e.id) ? (
                        <React.Fragment>
                          <button
                            type="button"
                            className="pill !border-[#b8352c] !text-[#b8352c]"
                            onClick={() => void deleteWork(e.id)}
                          >
                            {"Delete forever"}
                          </button>
                          <button
                            type="button"
                            className="pill"
                            onClick={() => setDeleteConfirm(null)}
                          >
                            {"Keep"}
                          </button>
                        </React.Fragment>
                      ) : (
                        <button
                          type="button"
                          className="pill"
                          onClick={() => setDeleteConfirm(String(e.id))}
                        >
                          {"Delete…"}
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </React.Fragment>
          )}
          {archive?.next && (
            <button
              type="button"
              className="btn mt-4"
              onClick={() => void refreshArchive(archive.next ?? 1)}
            >
              {"Load more"}
            </button>
          )}
          {null}
        </aside>
      )}
      {"memory" === step && (
        <PromptStep
          step={1}
          total={3}
          title={prompt}
          onTitle={nextPrompt}
          hint="Press the question for another one. Answer in a word or a page, or move on without."
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              continueToColour();
            }}
          >
            <label className="sr-only" htmlFor="memory">
              {prompt}
            </label>
            <textarea
              id="memory"
              ref={storyInput}
              value={story}
              maxLength={1600}
              rows={2}
              onChange={(e) => {
                let t = e.target.value;
                t.length > story.length &&
                  audio.note((t.charCodeAt(t.length - 1) + t.length) % 8);
                setStory(t);
                setPulse((e) => e + 1);
                setError("");
              }}
              onKeyDown={(e) => {
                "Enter" !== e.key ||
                  e.shiftKey ||
                  (e.preventDefault(), continueToColour());
              }}
              placeholder="Start typing…"
              className="answer mt-8"
            />
            <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-3">
              <GoButton type="submit">
                {story.trim() ? "Continue" : "Skip"}
              </GoButton>
              <GoButton quiet={true} onClick={nextPrompt}>
                {"Another question"}
              </GoButton>
            </div>
          </form>
        </PromptStep>
      )}
      {"feel" === step && (
        <React.Fragment>
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[9] cursor-crosshair touch-none"
            onPointerMove={pickColour}
            onPointerDown={pickColour}
            onClick={(e) => {
              "mouse" === e.nativeEvent.pointerType && setStep("image");
            }}
          />
          <PromptStep
            step={2}
            total={3}
            title="Find the colour."
            hint="Move across the room. Left to right is hue, top to bottom is depth. Click to keep it."
          >
            <label className="sr-only" htmlFor="hue">
              {"Hue"}
            </label>
            <input
              id="hue"
              type="range"
              min={0}
              max={0.99}
              step={0.01}
              value={colour ? colourHue(colour) : 0.6}
              onChange={(e) => {
                setColour(hslToHex(Number(e.target.value), 0.62, 0.62));
                setPulse((e) => e + 1);
              }}
              className="sr-only"
            />
            <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-3">
              <GoButton onClick={() => setStep("image")}>
                {colour ? "Keep this colour" : "Skip"}
              </GoButton>
              <GoButton quiet={true} onClick={() => setStep("memory")}>
                {"Back"}
              </GoButton>
              {colour && (
                <span
                  aria-hidden="true"
                  className="size-9 rounded-full border-2 border-white shadow-[0_4px_14px_rgba(0,0,0,0.2)]"
                  style={{
                    background: colour,
                  }}
                />
              )}
            </div>
          </PromptStep>
        </React.Fragment>
      )}
      {"image" === step && (
        <PromptStep
          step={3}
          total={3}
          title="Any pictures that hold it?"
          hint="Drop up to four photos anywhere on this page. They stay on your device; only a tiny colour map of them is kept."
        >
          <div className="mt-8 flex flex-wrap items-end gap-6">
            {photos.map((e, t) => (
              <div
                className="relative"
                style={{
                  rotate: `${[-4, 3, -2, 5][t % 4]}deg`,
                }}
                key={e.url}
              >
                <button
                  type="button"
                  aria-label={`View original photo ${t + 1}`}
                  onClick={() =>
                    setPhotoViewer({
                      urls: photos.map((e) => e.url),
                      grid: imageGrid,
                    })
                  }
                  className="block bg-white p-1.5 pb-6 shadow-[0_12px_28px_rgba(0,0,0,0.2)] transition-transform hover:-translate-y-1.5"
                >
                  <img
                    src={e.url}
                    alt={`Photo ${t + 1}`}
                    className="h-28 w-36 object-cover"
                  />
                </button>
                <button
                  type="button"
                  aria-label={`Remove photo ${t + 1}`}
                  onClick={() => {
                    var t;
                    t = e.url;
                    return void (URL.revokeObjectURL(t),
                    objectUrls.current.delete(t),
                    setPhotos((e) => e.filter((e) => e.url !== t)));
                  }}
                  className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full border border-line bg-white hover:border-ink"
                >
                  <Icon name="close" />
                </button>
              </div>
            ))}
            {photos.length < 4 && (
              <label
                className={`grid h-36 w-44 cursor-pointer place-items-center border border-dashed border-ink/70 bg-white/55 px-3 text-center text-sm transition hover:bg-white ${readingPhotos ? "opacity-60" : ""}`}
              >
                <input
                  type="file"
                  accept="image/*"
                  multiple={true}
                  className="sr-only"
                  disabled={readingPhotos}
                  onChange={(e) => {
                    readPhotos(e.target.files);
                    e.target.value = "";
                  }}
                />
                <span>
                  {readingPhotos
                    ? "Reading…"
                    : photos.length
                      ? "Drop another"
                      : "Drop photos here, or press to choose"}
                </span>
              </label>
            )}
          </div>
          {photos.length > 1 && (
            <div
              className="mt-5 flex flex-wrap items-center gap-x-6 text-[15px]"
              role="radiogroup"
              aria-label="How to compile the photos"
            >
              <span className="label">{"Compile"}</span>
              {["collage", "blend"].map((e) => (
                <button
                  type="button"
                  role="radio"
                  aria-checked={photoLayout === e}
                  className="navlink"
                  aria-expanded={photoLayout === e}
                  onClick={() => setPhotoLayout(e)}
                  key={e}
                >
                  {"collage" === e ? "Side by side" : "Blend"}
                </button>
              ))}
            </div>
          )}
          {photos.length > 0 && (
            <button
              type="button"
              className="navlink mt-3 text-[15px]"
              onClick={() =>
                setPhotoViewer({
                  urls: photos.map((e) => e.url),
                  grid: imageGrid,
                })
              }
            >
              {"View original"}
              {photos.length > 1 ? "s" : ""}
            </button>
          )}
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {error}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-3">
            <GoButton
              disabled={readingPhotos}
              onClick={function () {
                setTitle(titleFromStory(story));
                setError("");
                setArchiveOpen(false);
                setFocusId("draft");
                setStep("weaving");
                weavingTimer.current && clearTimeout(weavingTimer.current);
                weavingTimer.current = setTimeout(() => setStep("result"), 3e3);
              }}
            >
              {photos.length ? "Build the museum" : "Skip and build the museum"}
            </GoButton>
            <GoButton quiet={true} onClick={() => setStep("feel")}>
              {"Back"}
            </GoButton>
          </div>
        </PromptStep>
      )}
      {"weaving" === step && (
        <p
          role="status"
          className="rise absolute inset-x-0 bottom-20 z-10 px-5 text-center text-[clamp(1.6rem,4vw,2.6rem)] font-medium tracking-[-0.04em]"
        >
          {"The walls are arriving…"}
        </p>
      )}
      {"result" === step && (
        <section
          aria-label="Your artwork"
          className="readable-panel rise absolute inset-x-3 bottom-3 z-10 max-h-[65vh] overflow-auto border border-line bg-white/94 p-5 backdrop-blur sm:inset-x-auto sm:bottom-8 sm:left-8 sm:w-[25rem] sm:p-6"
        >
          <p className="label">{"Your moment"}</p>
          <label className="sr-only" htmlFor="title">
            {"Title"}
          </label>
          <input
            id="title"
            value={title}
            maxLength={72}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-2 w-full border-0 border-b border-line bg-transparent pb-1 text-[1.9rem] leading-none font-medium tracking-[-0.04em] outline-none focus:border-cobalt"
          />
          <p className="mt-3 max-h-24 overflow-auto text-sm leading-relaxed text-mute">
            {story.trim()}
          </p>
          <p className="label mt-4 mb-2">{"Make it with your hands"}</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-solid"
              onClick={() => openStudio("sculpture")}
            >
              {"Sculpture"}
            </button>
            <button
              type="button"
              className="btn btn-solid"
              onClick={() => openStudio("collage")}
            >
              {"Collage"}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => openStudio("music")}
            >
              {"Music disc"}
            </button>
          </div>
          <p className="label mt-4 mb-2">{"Or let your words become"}</p>
          <MediumPicker value={medium} onChange={setMedium} />
          {"sound" === medium && (
            <div className="mt-3">
              <SoundPreview
                memory={{
                  title: title,
                  story: story.trim(),
                  medium: medium,
                }}
              />
            </div>
          )}
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {error}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={saving}
              className="btn btn-solid"
              onClick={() => void saveDraft()}
            >
              {saving ? "Saving…" : "Keep in my archive"}
            </button>
            {photos.length > 0 && (
              <button
                type="button"
                className="btn"
                onClick={() =>
                  setPhotoViewer({
                    urls: photos.map((e) => e.url),
                    grid: imageGrid,
                  })
                }
              >
                {"View original"}
                {photos.length > 1 ? "s" : ""}
              </button>
            )}
            <button
              type="button"
              disabled={saving}
              className="btn"
              onClick={skipToMuseum}
            >
              {"Walk the museum"}
            </button>
            <button
              type="button"
              disabled={saving}
              className="btn"
              onClick={backToMuseum}
            >
              {"Start again"}
            </button>
          </div>
        </section>
      )}
      {"explore" === step && focusedWork && !studio && (
        <section
          aria-label="Artwork"
          className="readable-panel rise absolute inset-x-3 bottom-3 z-10 max-h-[65vh] overflow-auto border border-line bg-white/94 p-5 backdrop-blur sm:inset-x-auto sm:bottom-8 sm:left-8 sm:w-[25rem] sm:p-6"
        >
          <p className="label">
            {focusedWork.example
              ? "Collection"
              : focusedWork.artefact
                ? new Intl.DateTimeFormat("en", {
                    dateStyle: "medium",
                  }).format(new Date(focusedWork.artefact.createdAt))
                : "On display for this visit"}
            {focusedWork.memory.location
              ? ` · ${focusedWork.memory.location}`
              : ""}
            {" ·"}{" "}
            {"pottery" === parseExtra(focusedWork.memory.extra).activity
              ? "Repaired pottery"
              : "scrapbook" === parseExtra(focusedWork.memory.extra).activity
                ? "Scrapbook"
                : MEDIA[focusedWork.memory.medium].label}
          </p>
          <h2 className="mt-2 text-[2rem] leading-[0.98] font-medium tracking-[-0.045em] wrap-break-word">
            {focusedWork.memory.title}
          </h2>
          {parseExtra(focusedWork.memory.extra).prompt && (
            <p className="mt-2 text-xs text-mute">
              {parseExtra(focusedWork.memory.extra).prompt}
            </p>
          )}
          {focusedWork.memory.exhibition && (
            <p className="mt-2 text-xs text-mute">
              {"Part of “"}
              {focusedWork.memory.exhibition}
              {"”"}
            </p>
          )}
          <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-wrap wrap-break-word text-ink/80">
            {focusedWork.memory.story}
          </p>
          {"sound" === focusedWork.memory.medium && (
            <div className="mt-3">
              <SoundPreview memory={focusedWork.memory} />
            </div>
          )}
          {"cd" === focusedWork.memory.medium && (
            <DiscPlayer
              memory={focusedWork.memory}
              index={
                playingDisc?.id === focusedWork.id ? playingDisc.index : null
              }
              onPlay={(e) => {
                var t, i;
                let n;
                t = focusedWork.id;
                i = focusedWork.memory;
                n = parseExtra(i.extra).tracks ?? [];
                return void (audio.start(),
                stopTrack.current?.(),
                (stopTrack.current = audio.playTrack(
                  `${i.title}|${n[e] ?? "untitled"}`,
                )),
                audio.sfx("cdIn"),
                setPlayingDisc({
                  id: t,
                  index: e,
                }));
              }}
              onEject={function () {
                stopTrack.current?.();
                stopTrack.current = null;
                setPlayingDisc((e) => (e && audio.sfx("cdOut"), null));
              }}
            />
          )}
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {error}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-2.5">
            {focusedWork.placed && (
              <button
                type="button"
                disabled={saving}
                className="btn btn-solid"
                onClick={() => void savePlacedWork(focusedWork.id)}
              >
                {saving ? "Saving…" : "Keep in my archive"}
              </button>
            )}
            <button
              type="button"
              className="btn"
              onClick={() => setFocusId(null)}
            >
              <Icon name="back" />
              {" Back to the room"}
            </button>
            {originalPhotos[focusedWork.id] && (
              <button
                type="button"
                className="btn"
                onClick={() => setPhotoViewer(originalPhotos[focusedWork.id])}
              >
                {"View original"}
              </button>
            )}
            {parseExtra(focusedWork.memory.extra).activity && (
              <button
                type="button"
                className="btn"
                onClick={() => setExhibit(focusedWork.memory)}
              >
                {"Open exhibit"}
              </button>
            )}
            <button
              type="button"
              className="btn"
              onClick={() => reimagine(focusedWork.memory)}
            >
              {"Reimagine a copy"}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => openDeleter(focusedWork.id)}
            >
              Take to The Deleter
            </button>
          </div>
        </section>
      )}
      {toast && (
        <p
          role="status"
          className="rise pointer-events-none absolute top-[76px] left-1/2 z-30 max-w-[calc(100%-2rem)] -translate-x-1/2 border border-line bg-white px-4 py-2 text-center text-[13px]"
        >
          {toast}
        </p>
      )}
      {hoveredWork && canExplore && (
        <p className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full border border-line bg-white px-4 py-2 text-[13px]">
          {hoveredWork.title}{" "}
          <span className="text-mute">
            {"· "}
            {MEDIA[hoveredWork.medium].label}
          </span>
        </p>
      )}
      {roomView && pointerLocked && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-10 size-1.5 -translate-1/2 rounded-full bg-ink/70 ring-4 ring-white/50"
        />
      )}
      {roomView && introDismissed && (
        <p className="walking-hint pointer-events-none absolute right-5 bottom-5 left-5 z-0 text-center text-[12px] text-mute sm:left-auto sm:max-w-[26rem] sm:text-right">
          {pointerLocked ? (
            "Look with the mouse · WASD to walk · click to inspect · Esc to free the cursor"
          ) : (
            <React.Fragment>
              <span className="hidden sm:inline">
                {
                  "WASD or arrow keys to walk · drag to look · click a work to inspect it · click the floor to walk there"
                }
              </span>
              <span className="sm:hidden">
                {
                  "Drag to look · tap the floor to walk · tap a work to inspect it"
                }
              </span>
            </React.Fragment>
          )}
        </p>
      )}
      {interactionHint && !roomView && (
        <p className="pointer-events-none absolute right-5 bottom-5 z-0 hidden max-w-[22rem] text-right text-[12px] text-mute sm:right-8 sm:block">
          {interactionHint}
        </p>
      )}
      {"burner" === studio && (
        <MusicStudio
          onClose={closeStudio}
          onPlace={function (e) {
            let i = `cd:${++nextWorkId.current}`;
            setPlacedWorks((t) => [
              ...t,
              {
                id: i,
                memory: e,
              },
            ]);
            setStudio(null);
            setStep("explore");
            setFocusId(i);
            showToast(
              "Your disc is on its pedestal. Select it to put it in the player.",
            );
          }}
        />
      )}
      {"studio" === studio && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="The Studio"
          className="rise fixed inset-0 z-30 overflow-auto bg-[#f7f6f3]/94 px-5 py-16 backdrop-blur-md"
        >
          <div className="mx-auto w-full max-w-[44rem]">
            <p className="label">{"The Studio"}</p>
            <h2 className="question mt-3 !text-[clamp(2.2rem,5vw,4rem)]">
              {"How do you want to hold this moment?"}
            </h2>
            <label className="sr-only" htmlFor="studio-entry">
              {"What is it about? Optional."}
            </label>
            <textarea
              id="studio-entry"
              value={story}
              maxLength={1600}
              rows={2}
              onChange={(e) => setStory(e.target.value)}
              placeholder="What is it about? You can leave this empty."
              className="answer mt-6"
            />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {[
                [
                  "sculpture",
                  "Sculpture",
                  "Stack, stretch, engrave and break soft shapes.",
                ],
                [
                  "collage",
                  "Collage",
                  "Tear, layer and thread photographs and notes.",
                ],
                [
                  "music",
                  "Music disc",
                  "Burn a disc of songs and give it a player.",
                ],
              ].map(([e, t, i]) => (
                <li key={e}>
                  <button
                    type="button"
                    onClick={() => openStudio(e)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left hover:text-cobalt"
                  >
                    <span>
                      <span className="block text-[1.6rem] leading-none font-medium tracking-[-0.04em]">
                        {t}
                      </span>
                      <span className="mt-1 block text-sm text-mute">{i}</span>
                    </span>
                    <Icon name="arrow" />
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className="btn mt-5" onClick={closeStudio}>
              <Icon name="back" />
              {" Back to the museum"}
            </button>
          </div>
        </div>
      )}
      {"sculpture" === studio && (
        <SculptureStudio
          story={story}
          colour={colour}
          seed={reimagineSeed.parts}
          defaultTitle={titleFromStory(story)}
          onClose={closeStudio}
          onFinish={function ({ title: e, parts: t }) {
            placeCreation(
              {
                title: e,
                story: story.trim() || e,
                medium: "sculpture",
                extra: JSON.stringify({
                  parts: t,
                  prompt: story.trim() ? prompt : undefined,
                  cover: colour ?? undefined,
                }),
              },
              "Your sculpture stands on its pedestal. Move the cursor to turn it.",
            );
          }}
        />
      )}
      {"collage" === studio && (
        <CollageStudio
          story={story}
          photos={photos.map((e) => e.url)}
          fragments={reimagineSeed.fragments}
          defaultTitle={titleFromStory(story)}
          onClose={closeStudio}
          onFinish={function ({ title: e, picture: t }) {
            placeCreation(
              {
                title: e,
                story: story.trim() || e,
                medium: "collage",
                picture: t,
                extra: story.trim()
                  ? JSON.stringify({
                      prompt: prompt,
                    })
                  : null,
              },
              "Your collage is framed. Move towards its lower corner to peel it back.",
            );
          }}
        />
      )}
      {diaryOpen && (
        <DiaryEntry
          initial={diaryInitial}
          onClose={() => {
            setIntroDismissed(true);
            setDiaryOpen(false);
            setDiaryInitial(undefined);
          }}
          onPlace={(e) => {
            let i = `mk:${++nextWorkId.current}`;
            setPlacedWorks((t) => [
              ...t,
              {
                id: i,
                memory: e,
              },
            ]);
            setFocusId(i);
            setStep("explore");
            showToast(
              "Placed in your museum. Keep it in your archive to save it on this device.",
            );
          }}
        />
      )}
      {exhibit && (
        <ExhibitViewer
          memory={exhibit}
          onClose={() => setExhibit(null)}
          onRevisit={() => reimagine(exhibit)}
        />
      )}
      {photoViewer && (
        <PhotoViewer
          urls={photoViewer.urls}
          grid={photoViewer.grid}
          onClose={() => setPhotoViewer(null)}
        />
      )}
      {deleter && (
        <Deleter
          works={pieces}
          initialId={deleter.initialId}
          onClose={() => {
            setDeleter(null);
            setFocusId(null);
          }}
          onRetire={retireWork}
          onReimagine={(memory) => {
            setDeleter(null);
            setFocusId(null);
            reimagine(memory);
          }}
        />
      )}
      <SceneTransition
        sceneKey={`${studio ?? "room"}|${diaryOpen}|${exhibit?.title ?? ""}|${Boolean(deleter)}|${Boolean(photoViewer)}`}
      />
    </div>
  );
}
export default App;
