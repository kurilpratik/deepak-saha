import type { Artwork } from "./types";

// Stock photos from Pexels standing in for Deepak's paintings.
const demo = (n: number, width: number, height: number, alt: string): Artwork => ({
  id: `demo-art-${n}`,
  title: `Demo art ${n}`,
  details: "Title, medium and year to be added",
  alt,
  src: `/images/demo-art/demo-art-${n}.jpg`,
  width,
  height,
  demo: true,
});

export const artworks: Artwork[] = [
  demo(1, 936, 650, "Thick blue, white and grey paint"),
  demo(2, 488, 650, "A broad black brush sweep on white"),
  demo(3, 867, 650, "Trees beside a river under a green sky"),
  demo(4, 940, 630, "Dark brown and amber strokes with a yellow glow"),
  demo(5, 433, 650, "Curved blue strokes around a yellow one"),
  demo(6, 867, 650, "Deep blue canvas with a fall of yellow light"),
  demo(7, 940, 627, "Pale green field with broken dark blue marks"),
  demo(8, 904, 650, "An orange band between blue sky and blue ground"),
  demo(9, 867, 650, "Blue and white paint like a sky over snow"),
];

/** The four works on the home page, in the order they are placed there. */
export const homeArtworkIds = ["demo-art-2", "demo-art-1", "demo-art-3", "demo-art-5"];
