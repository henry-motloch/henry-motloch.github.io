import { useEffect } from 'react';

/**
 * Preloads the images surrounding the current index so navigating a gallery
 * feels instant. `radius` controls how many neighbours in each direction.
 */
export function usePreloadImages(sources: string[], currentIndex: number, radius = 2) {
  useEffect(() => {
    if (sources.length === 0) return;
    const seen = new Set<string>();
    for (let offset = 1; offset <= radius; offset++) {
      for (const i of [currentIndex + offset, currentIndex - offset]) {
        const index = ((i % sources.length) + sources.length) % sources.length;
        const src = sources[index];
        if (!src || seen.has(src)) continue;
        seen.add(src);
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      }
    }
  }, [sources, currentIndex, radius]);
}
