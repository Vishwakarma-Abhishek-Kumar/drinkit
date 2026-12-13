import { useEffect, useState } from 'react';

export function useRotatingIndex(length: number, interval = 2400, paused = false) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused || length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % length), interval);
    return () => clearInterval(id);
  }, [length, interval, paused]);
  return index;
}
