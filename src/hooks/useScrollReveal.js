import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver hook for GPU-friendly scroll reveals.
 * Respects prefers-reduced-motion automatically.
 */
export function useScrollReveal({
  threshold = 0.12,
  rootMargin = '0px 0px -36px 0px',
  once = true
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  });

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin, once]);

  return [ref, isVisible];
}

/**
 * Restrained desktop-only mouse parallax / 3D tilt helper.
 * Automatically disabled on touch screens and reduced-motion setups.
 */
export function useDesktopTilt(maxDeg = 4) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, shiftX: 0, shiftY: 0 });
  const enabledRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const coarsePointer = window.matchMedia?.('(pointer: coarse)')?.matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    enabledRef.current = !coarsePointer && !reducedMotion;
  }, []);

  const handleMouseMove = (e) => {
    if (!enabledRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-ny * maxDeg * 2).toFixed(2)),
      rotateY: Number((nx * maxDeg * 2).toFixed(2)),
      shiftX: Number((-nx * 10).toFixed(1)),
      shiftY: Number((-ny * 10).toFixed(1))
    });
  };

  const handleMouseLeave = () => {
    if (!enabledRef.current) return;
    setTilt({ rotateX: 0, rotateY: 0, shiftX: 0, shiftY: 0 });
  };

  return { tilt, handleMouseMove, handleMouseLeave };
}
