import { useLayoutEffect, useRef } from "react";

/** A pale dissolve softens modal changes without blocking clicks or reduced motion. */
export function SceneTransition({ sceneKey }) {
  const surface = useRef(null),
    previous = useRef(sceneKey);
  useLayoutEffect(() => {
    if (previous.current === sceneKey) return;
    previous.current = sceneKey;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = surface.current.animate(
      [{ opacity: 0.88 }, { opacity: 0 }],
      { duration: 360, easing: "ease-out" },
    );
    return () => animation.cancel();
  }, [sceneKey]);
  return <div ref={surface} aria-hidden="true" className="scene-dissolve" />;
}
