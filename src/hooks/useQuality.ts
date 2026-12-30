import { useEffect, useState } from 'react';

export type Quality = 'high' | 'medium' | 'low';

/**
 * Device quality tier for the 3D scenes.
 * High: desktop-class GPU budget (shadows, transmission, full particle count).
 * Medium: phones and small screens (no shadows, fewer particles).
 * Low: very constrained devices (flat materials, minimal geometry).
 */
export function detectQuality(): Quality {
  if (typeof window === 'undefined') return 'medium';
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const small = window.innerWidth < 720;
  if (cores <= 2 || memory <= 2) return 'low';
  if (small || cores <= 4 || memory <= 4) return 'medium';
  return 'high';
}

export function useQuality(): Quality {
  const [quality, setQuality] = useState<Quality>(() => detectQuality());
  useEffect(() => {
    const onResize = () => setQuality(detectQuality());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return quality;
}
