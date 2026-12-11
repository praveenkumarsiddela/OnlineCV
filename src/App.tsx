import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { installAnchorScroll } from './lib/scroll';
import { startSmoothScroll } from './lib/smooth';
import { AmbientLayer } from './components/ambient/AmbientLayer';
import { Cursor } from './components/motion/Cursor';
import { Loader } from './components/motion/Loader';
import { ScrollProgress } from './components/motion/ScrollProgress';
import { About } from './sections/About';
import { Architecture } from './sections/Architecture';
import { Contact } from './sections/Contact';
import { Credentials } from './sections/Credentials';
import { Hero } from './sections/Hero';
import { Journey } from './sections/Journey';
import { Nav } from './sections/Nav';
import { Projects } from './sections/Projects';
import { TechUniverse } from './sections/TechUniverse';

export default function App() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);
  useEffect(() => installAnchorScroll(), []);
  useEffect(() => startSmoothScroll(), []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-crimson focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Loader onDone={onDone} />
      <AmbientLayer />
      <ScrollProgress />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <TechUniverse />
        <Journey />
        <Architecture />
        <Projects />
        <Credentials />
        <Contact />
      </main>
    </MotionConfig>
  );
}
