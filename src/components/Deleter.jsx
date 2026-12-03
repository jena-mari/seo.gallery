import { useEffect, useRef, useState } from "react";
import { MEDIA } from "../lib/artwork.js";

/** Removing a work is reversible: originals are kept off display in the archive. */
export function Deleter({ works, initialId, onClose, onRetire, onReimagine }) {
  const dialog = useRef(null),
    [selection, setSelection] = useState(initialId ?? null);
  const [removed, setRemoved] = useState(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const work = works.find((item) => item.id === selection);
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  async function retire() {
    setBusy(true);
    setError("");
    try {
      await onRetire(work);
      setRemoved(work);
      setSelection(null);
    } catch (error) {
      setError(
        error.message ||
          "This work could not be taken off display. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      className="deleter-dialog"
      aria-label="The Deleter"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
    >
      <div className="deleter-content">
        <div className="flex items-center justify-between gap-4">
          <p className="label">The Deleter</p>
          <button
            className="navlink"
            type="button"
            disabled={busy}
            onClick={onClose}
          >
            Back to the museum
          </button>
        </div>
        <h1 className="mt-10 text-[clamp(2.8rem,6vw,5.6rem)] leading-none font-medium tracking-[-.06em]">
          {removed ? "A little more room." : "Make room for something new."}
        </h1>
        {removed ? (
          <>
            <p className="mt-6 max-w-xl leading-relaxed text-mute">
              “{removed.memory.title}” is off display. Your original is safe in
              the archive, ready whenever you want to bring it back.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn btn-solid"
                onClick={() => onReimagine(removed.memory)}
              >
                Make something from its fragments
              </button>
              <button type="button" className="btn" onClick={onClose}>
                Return to the room
              </button>
            </div>
          </>
        ) : work ? (
          <>
            <p className="label mt-8">{MEDIA[work.memory.medium].label}</p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight">
              {work.memory.title}
            </h2>
            <p className="mt-4 max-w-xl whitespace-pre-wrap leading-relaxed text-mute">
              {work.memory.story}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-mute">
              Take this work off display. It will stay in your archive and can
              be put back on the wall.
            </p>
            {error && (
              <p role="alert" className="mt-4 text-red-600">
                {error}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={busy}
                className="btn btn-solid"
                onClick={retire}
              >
                {busy ? "Putting it away…" : "Take off display"}
              </button>
              <button
                type="button"
                disabled={busy}
                className="btn"
                onClick={() => setSelection(null)}
              >
                Choose another work
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="mt-6 max-w-xl leading-relaxed text-mute">
              Choose a work you would like to take off display. There is no need
              to erase its story.
            </p>
            <ul className="mt-8 max-h-[45vh] overflow-y-auto divide-y divide-line border-y border-line">
              {works
                .filter((work) => work.id !== "draft")
                .map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-5 py-4 text-left hover:text-cobalt"
                      onClick={() => setSelection(item.id)}
                    >
                      <span>
                        <span className="block text-lg font-medium">
                          {item.memory.title}
                        </span>
                        <span className="text-xs text-mute">
                          {MEDIA[item.memory.medium].label}
                        </span>
                      </span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </li>
                ))}
            </ul>
            {!works.length && (
              <p className="mt-5 text-mute">
                There are no works on display just now.
              </p>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}
