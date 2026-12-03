// Reconstructed from your published prototype; editable React source.
export let savePayload = (e) => ({
  intent: "save",
  title: e.title.trim() || "Untitled moment",
  story: e.story.trim() || e.title.trim() || "Untitled moment",
  medium: e.medium,
  location: e.location ?? "",
  imageGrid: e.imageGrid ?? null,
  exhibition: e.exhibition ?? "",
  extra: e.extra ?? null,
  lat: e.lat ?? null,
  lng: e.lng ?? null,
  picture: e.picture ?? null,
});
