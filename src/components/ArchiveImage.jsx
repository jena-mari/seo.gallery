/** Plain image equivalent of the prototype's Next.js image component. */
export function ArchiveImage({ unoptimized, priority, ...props }) {
  return <img loading={priority ? "eager" : "lazy"} {...props} />;
}
