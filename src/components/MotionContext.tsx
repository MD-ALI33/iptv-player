import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface MotionContextValue {
  paused: boolean;
  togglePaused: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  paused: false,
  togglePaused: () => {},
});

export function MotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('motion-paused', paused);
  }, [paused]);

  return (
    <MotionContext.Provider value={{ paused, togglePaused: () => setPaused((p) => !p) }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
