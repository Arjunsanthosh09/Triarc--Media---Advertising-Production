/**
 * TRIARC - Films Catalog Data
 * 
 * Edit this array to add, remove, or reorder films in the #work section.
 * Fields:
 *   - src (string, required): path to video file
 *   - poster (string, optional): path to poster thumbnail image
 *   - title (string, optional): film title (defaults to "Film 01", "Film 02", etc.)
 *   - category (string, optional): production category / genre
 *   - orientation (string, optional): "portrait" | "landscape" | "square"
 *   - ratio (string, optional): aspect ratio, e.g. "16/9", "9/16", "4/5", "1/1", "4/3"
 */
const FILMS = [
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/film-09.mp4",
    title: "Film 01",
    category: "Commercial Spot",
    orientation: "landscape",
    ratio: "16/9"
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/film-02.mp4",
    title: "Film 02",
    category: "Brand Story",
    orientation: "landscape",
    ratio: "16/9"
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/film-03.mp4",
    title: "Film 03",
    category: "Digital Campaign",
    orientation: "landscape",
    ratio: "16/9"
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/film-04.mp4",
    title: "Film 04",
    category: "Commercial Production",
    orientation: "landscape",
    ratio: "16/9"
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/film-16.mp4",
    title: "Film 05",
    category: "Commercial Film",
    orientation: "portrait",
    ratio: "9/16"
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/film-05.mp4",
    title: "Film 06",
    category: "Fashion Reel",
    orientation: "portrait",
    ratio: "9/16"
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/film-06.mp4",
    title: "Film 07",
    category: "Brand Identity",
    orientation: "landscape",
    ratio: "16/9"
  },
  {
    src: "https://lyltlzywpyeklrdd.public.blob.vercel-storage.com/film-08.mp4",
    title: "Film 08",
    category: "Cinematic Film",
    orientation: "landscape",
    ratio: "16/9"
  },
  {
    src: "https://pvhwni12j2lpvz5u.public.blob.vercel-storage.com/film-01.mp4",
    title: "Film 09",
    category: "Advertising Film",
    orientation: "portrait",
    ratio: "9/16"
  },
  {
    src: "https://lyltlzywpyeklrdd.public.blob.vercel-storage.com/film-11.mp4",
    title: "Film 10",
    category: "Digital Campaign",
    orientation: "landscape",
    ratio: "16/9"
  },
  {
    src: "https://lyltlzywpyeklrdd.public.blob.vercel-storage.com/film-12.mp4",
    title: "Film 11",
    category: "Fashion & Lifestyle",
    orientation: "landscape",
    ratio: "16/9"
  },
  {
    src: "https://lyltlzywpyeklrdd.public.blob.vercel-storage.com/film-13.mp4",
    title: "Film 12",
    category: "Documentary Craft",
    orientation: "landscape",
    ratio: "4/3"
  },
  {
    src: "https://lyltlzywpyeklrdd.public.blob.vercel-storage.com/film-14.mov",
    title: "Film 13",
    category: "Visual Campaign",
    orientation: "landscape",
    ratio: "16/9"
  },
  {
    src: "https://lyltlzywpyeklrdd.public.blob.vercel-storage.com/film-15.mp4",
    title: "Film 14",
    category: "Brand Anthem",
    orientation: "landscape",
    ratio: "16/9"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FILMS };
}
