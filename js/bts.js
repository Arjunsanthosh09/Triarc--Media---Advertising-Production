/**
 * TRIARC - Behind The Production (BTS) Catalog Data
 * 
 * Edit this array to add, remove, reorder, or rename BTS videos in the #bts section.
 * The fan deck automatically adapts to any number of items (from 1 to 10).
 * 
 * Fields:
 *   - src (string, required): path to video file
 *   - poster (string, optional): path to poster thumbnail image
 *   - title (string, required): card & tab heading
 *   - subtitle (string, optional): small caption inside the card
 *   - note (string, optional): detailed description shown below the fan deck
 */
const BTS = [
  {
    src: "https://f5xfwbzq6hem9ido.public.blob.vercel-storage.com/bts-1.mp4",
    poster: "assets/posters/bts-1.jpg",
    title: "BTS videos",
    subtitle: "On-set documentary footage",
    note: "Behind-the-scenes moments from previous projects."
  },
  {
    src: "https://f5xfwbzq6hem9ido.public.blob.vercel-storage.com/bts-2.mp4",
    poster: "assets/posters/bts-2.jpg",
    title: "Camera & lighting",
    subtitle: "Technical visual craft",
    note: "Camera and lighting setups that shape every frame."
  },
  {
    src: "https://f5xfwbzq6hem9ido.public.blob.vercel-storage.com/bts-3.mp4",
    poster: "assets/posters/bts-3.jpg",
    title: "Shooting sequences",
    subtitle: "Live action scene work",
    note: "Shooting sequences as they unfold on set."
  },
  {
    src: "https://f5xfwbzq6hem9ido.public.blob.vercel-storage.com/bts-4.MOV",
    poster: "assets/posters/bts-4.jpg",
    title: "Direction & production",
    subtitle: "Guiding creative vision",
    note: "Direction and production activities, shot by shot."
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/bts-5.mp4",
    poster: "assets/posters/bts-5.jpg",
    title: "Set preparation",
    subtitle: "Environment & staging setup",
    note: "Set preparation and execution, from first setup to last."
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/bts-6.mp4",
    poster: "assets/posters/bts-6.jpg",
    title: "Behind the scenes 06",
    subtitle: "Cinematic execution",
    note: "Capturing candid production moments and technical precision."
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/bts-7.MOV",
    poster: "assets/posters/bts-7.jpg",
    title: "Behind the scenes 07",
    subtitle: "Lighting and sound staging",
    note: "Balancing dynamic lighting configurations and on-location audio."
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/bts-8.MOV",
    poster: "assets/posters/bts-8.jpg",
    title: "Behind the scenes 08",
    subtitle: "Post-shoot wrap & review",
    note: "Reviewing footage and orchestrating post-production alignment."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { BTS };
}
