const files = import.meta.glob<string>("../assets/projects/**/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

/** Turns "arifQueue/map" from the content file into a built image URL. */
export function projectImage(path: string): string {
  const url = files[`../assets/projects/${path}.webp`];
  if (!url) throw new Error(`No image at src/assets/projects/${path}.webp`);
  return url;
}
