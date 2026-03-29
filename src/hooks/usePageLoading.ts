"use client";

import { useState, useEffect } from "react";

export function usePageLoading(delay: number = 100) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // First, mark as ready after a short delay
    const readyTimer = setTimeout(() => {
      setIsReady(true);
    }, delay);

    // Then mark as loaded after content is ready
    const loadedTimer = setTimeout(() => {
      setIsLoaded(true);
    }, delay + 50);

    return () => {
      clearTimeout(readyTimer);
      clearTimeout(loadedTimer);
    };
  }, [delay]);

  return { isLoaded, isReady };
}

export function useImageLoading() {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  const handleImageLoad = (src: string) => {
    setLoadedImages(prev => new Set(prev).add(src));
  };

  const isImageLoaded = (src: string) => loadedImages.has(src);

  return { handleImageLoad, isImageLoaded };
}