import { useState, useEffect, useRef, RefObject } from 'react';

/**
 * Custom hook for lazy loading videos using Intersection Observer
 * Only loads and plays videos when they enter the viewport
 */
export const useLazyVideo = (
  options: IntersectionObserverInit = { threshold: 0.1, rootMargin: '100px' }
): {
  containerRef: RefObject<HTMLDivElement>;
  videoRef: RefObject<HTMLVideoElement>;
  isVisible: boolean;
  isPlaying: boolean;
  togglePlayPause: () => void;
} => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        // Start playing when visible
        if (videoRef.current) {
          videoRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch(() => {
            setIsPlaying(false);
          });
        }
      } else {
        // Pause when not visible to save resources
        if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      }
    }, options);

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [options]);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          setIsPlaying(false);
        });
      }
    }
  };

  return { containerRef, videoRef, isVisible, isPlaying, togglePlayPause };
};

export default useLazyVideo;
