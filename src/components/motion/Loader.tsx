import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { profile } from '../../content/profile';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

/** Short cinematic entrance. Skipped for reduced motion and on repeat visits in a session. */
export function Loader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotionPref();
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem('ps-intro');
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!show || reduced) {
      setShow(false);
      onDone();
      return;
    }
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem('ps-intro', '1');
      } catch {
        /* private mode */
      }
      setShow(false);
    }, 1500);
    return () => clearTimeout(t);
  }, [show, reduced, onDone]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && !reduced && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] grid place-items-center bg-void"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, letterSpacing: '0.6em' }}
              animate={{ opacity: 1, scale: 1, letterSpacing: '0.12em' }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-6xl font-bold text-chrome md:text-8xl"
            >
              {profile.initials}
            </motion.div>
            <div className="h-px w-56 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.2, ease: [0.7, 0, 0.2, 1] }}
                className="h-full w-full bg-gradient-to-r from-blood via-crimson to-ember shadow-[0_0_14px_#e50914]"
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="kicker"
            >
              {profile.role}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
