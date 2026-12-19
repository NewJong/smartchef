import { useEffect, useState } from 'react';

export function useLinger(visible: boolean, duration: number) {
  const [mounted, setMounted] = useState(visible);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(false), duration);
    return () => clearTimeout(timer);
  }, [visible, duration]);

  return mounted;
}
