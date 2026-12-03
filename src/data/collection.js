// Reconstructed from your published prototype; editable React source.
import { paletteGrid } from "./../lib/artwork.js";
export let EXAMPLE_WORKS = [
  {
    id: "ex-1",
    medium: "thread",
    title: "A Pause in the Blue",
    location: "Birrarung Marr",
    story:
      "On the walk home, I stopped on the bridge. The light had gone blue and the river seemed to hold still. There was nowhere else I needed to be for a minute.",
  },
  {
    id: "ex-2",
    medium: "knit",
    title: "Grandmother's Kitchen",
    location: "Porto",
    imageGrid: paletteGrid(["#d9a05b", "#a74a43", "#f2d9a0", "#7a5e4c"]),
    story:
      "Home is my grandmother's kitchen, where I could smell freshly baked bread on Sunday afternoons.",
  },
  {
    id: "ex-3",
    medium: "clay",
    title: "A Tiny Café in Kyoto",
    location: "Kyoto",
    imageGrid: paletteGrid(["#8FA35E", "#EFE3CB", "#B38B6D"]),
    story:
      "A tiny café between two quiet streets. For the first time, I stopped rushing.",
  },
  {
    id: "ex-4",
    medium: "ink",
    title: "Rain on the Windowsill",
    location: "Brunswick",
    story:
      "I left the window open a crack and watched the first drops leave dark dots on the sill. Within a minute I couldn't tell which had fallen first.",
  },
  {
    id: "ex-5",
    medium: "knit",
    title: "The Ocean at Byron",
    location: "Byron Bay",
    imageGrid: paletteGrid(["#3f8fa8", "#79c0c8", "#f1ead8", "#2d5677"]),
    story:
      "Home is the ocean. I feel peaceful whenever I hear the waves arrive and leave again.",
  },
  {
    id: "ex-6",
    medium: "clay",
    title: "Eight Seats and Steam",
    location: "Shinjuku",
    imageGrid: paletteGrid(["#D99C52", "#A74A43", "#F2D9A0"]),
    story:
      "Eight seats and a lot of steam. The chef nodded when I finished the broth.",
  },
  {
    id: "ex-7",
    medium: "sound",
    title: "A Familiar Voice",
    location: "A voicemail",
    story:
      "My mum left a message to ask if I'd eaten. I saved it because of the little breath she took before saying my name.",
  },
  {
    id: "ex-8",
    medium: "postcard",
    title: "Wish You Were Slower",
    location: "Lisbon",
    imageGrid: paletteGrid(["#e8b04a", "#d9604a", "#fbe9c4"]),
    story: "The tram climbed the hill like it had all afternoon. So did I.",
  },
  {
    id: "ex-9",
    medium: "sculpture",
    title: "Too Many Things at Once",
    story:
      "The email, the phone call, the dishes, the thing I forgot. Everything arrived at the same minute.",
    extra: JSON.stringify({
      prompt: "What has been on your mind lately?",
      parts: [
        {
          k: "cube",
          m: "clay",
          c: "#e8604c",
          x: 0,
          y: 0.2,
          z: 0,
          sx: 1.1,
          sy: 0.8,
          sz: 1,
          o: 1,
          ry: 0.3,
          rz: 0,
        },
        {
          k: "sphere",
          m: "glass",
          c: "#5b8fd9",
          x: 0.1,
          y: 0.68,
          z: 0.02,
          sx: 0.8,
          sy: 0.8,
          sz: 0.8,
          o: 0.7,
          ry: 0,
          rz: 0,
        },
        {
          k: "cylinder",
          m: "stone",
          c: "#f3ede2",
          x: -0.08,
          y: 1.1,
          z: 0,
          sx: 0.7,
          sy: 0.7,
          sz: 0.7,
          o: 1,
          ry: 0.4,
          rz: 0.5,
          t: "enough",
        },
        {
          k: "cone",
          m: "metal",
          c: "#f2b84b",
          x: 0.06,
          y: 1.47,
          z: 0.03,
          sx: 0.7,
          sy: 0.7,
          sz: 0.7,
          o: 1,
          ry: 0,
          rz: -0.35,
        },
      ],
    }),
  },
  {
    id: "ex-10",
    medium: "cup",
    title: "Flat white, no sugar",
    location: "Fitzroy",
    imageGrid: paletteGrid(["#c9855a", "#f3e6d2", "#6b4a38"]),
    story: "The cup was too warm to hold and too good to put down.",
  },
  {
    id: "ex-11",
    medium: "cd",
    title: "Songs for the Night Tram",
    extra: JSON.stringify({
      tracks: [
        "Last Stop Lullaby",
        "Wet Pavement",
        "Window Seat",
        "Morning Is Coming",
      ],
      note: "for the ride home",
      cover: "#4f6fd8",
    }),
    story: "Four songs, burned on a Tuesday, for the ride home.",
  },
  // The preserved chat describes six additional everyday studies but contains no
  // source or titles for them. These are editable stand-ins, not recovered originals.
  {
    id: "ex-12",
    medium: "ticket",
    title: "The long way home",
    location: "An everyday journey",
    story: "A ticket kept for the journey, rather than the destination.",
    imageGrid: paletteGrid(["#dfc59e", "#b66f59", "#f1e8d6"]),
  },
  {
    id: "ex-13",
    medium: "map",
    title: "A familiar corner",
    location: "Around the neighbourhood",
    story: "A small map of a place that becomes familiar through returning.",
    imageGrid: paletteGrid(["#879d85", "#d8cfad", "#6f929a"]),
  },
  {
    id: "ex-14",
    medium: "postcard",
    title: "Something to write home about",
    story: "An ordinary afternoon, held on the back of a postcard.",
    imageGrid: paletteGrid(["#c58472", "#ead9b9", "#839a91"]),
  },
  {
    id: "ex-15",
    medium: "ink",
    title: "The first quiet hour",
    story: "A study of the soft light before the day gets busy.",
    imageGrid: paletteGrid(["#a9b7c8", "#eadcc9", "#887f9b"]),
  },
  {
    id: "ex-16",
    medium: "polaroid",
    title: "A square of afternoon",
    story:
      "Afternoon light caught for a moment, kept as a little square of colour.",
    imageGrid: paletteGrid(["#dfb37b", "#a5b6a5", "#eddfc9"]),
  },
  {
    id: "ex-17",
    medium: "clay",
    title: "A small blue bowl",
    story: "A blue bowl, shaped by the small routines of an everyday table.",
    imageGrid: paletteGrid(["#7393a6", "#d8c6a8", "#b4bdba"]),
  },
];
export let REVEAL_STEPS = {
  memory: 0.8,
  feel: 0.88,
  image: 0.92,
  weaving: 1,
  result: 1,
  explore: 1,
};
export let DIARY_PROMPTS = [
  {
    label: "Feeling",
    q: "How are you feeling today?",
  },
  {
    label: "On my mind",
    q: "What has been on your mind lately?",
  },
  {
    label: "Today",
    q: "What happened today that you want to remember?",
  },
  {
    label: "Unsaid",
    q: "Is there something you wish you could express differently?",
  },
  {
    label: "Holding on",
    q: "What are you currently holding on to?",
  },
  {
    label: "Leaving behind",
    q: "What would you like to leave behind?",
  },
];
export let hslToHex = (e, t, i) => {
  let n = t * Math.min(i, 1 - i),
    r = (t) => {
      let r = (t + 12 * e) % 12;
      return Math.round(255 * (i - n * Math.max(-1, Math.min(r - 3, 9 - r, 1))))
        .toString(16)
        .padStart(2, "0");
    };
  return `#${r(0)}${r(8)}${r(4)}`;
};
export let colourHue = (e) => {
  let [t, i, n] = [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16) / 255),
    r = Math.max(t, i, n),
    a = r - Math.min(t, i, n);
  return a
    ? ((60 *
        (r === t
          ? ((i - n) / a) % 6
          : r === i
            ? (n - t) / a + 2
            : (t - i) / a + 4) +
        360) %
        360) /
        360
    : 0.6;
};
export let adjustColour = (e, t) =>
  `#${[1, 3, 5]
    .map((i) => {
      let n = parseInt(e.slice(i, i + 2), 16);
      return Math.round(t >= 0 ? n + (255 - n) * t : n * (1 + t))
        .toString(16)
        .padStart(2, "0");
    })
    .join("")}`;
export let titleFromStory = (e) => {
  let t = "";
  for (let i of e.trim().replace(/\s+/g, " ").split(" ")) {
    if (t && `${t} ${i}`.length > 26) break;
    t = t ? `${t} ${i}` : i;
  }
  return (t = t.replace(/[.,;:!?…\-–—]+$/, "").slice(0, 72))
    ? t[0].toUpperCase() + t.slice(1)
    : "Untitled moment";
};
export let INTERACTION_HINTS = {
  sculpture: "Move your cursor across the view to turn the sculpture around.",
  collage: "Move towards the lower corner to peel the collage back.",
  thread: "Move your cursor across the work to pull its threads apart.",
  knit: "Move your cursor across the stitches to push them apart.",
  clay: "Press and drag across the clay to knead it.",
  ink: "Move your cursor across the work to push the ink aside.",
  sound: "Move your cursor across the waves to raise them.",
  postcard: "Move your cursor over the card to see it catch the light.",
  polaroid: "Move your cursor over the print to see it catch the light.",
};
