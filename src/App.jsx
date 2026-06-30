import { useState, useCallback } from "react";
import Preloader from "./components/Preloader.jsx";
import Cursor from "./components/Cursor.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Stack from "./components/Stack.jsx";
import Work from "./components/Work.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [heroStarted, setHeroStarted] = useState(false);
  const [hovering, setHovering] = useState(false);

  const handlePreloaderDone = useCallback(() => {
    setLoaded(true);
    setHeroStarted(true);
  }, []);

  const onHoverStart = useCallback(() => setHovering(true), []);
  const onHoverEnd = useCallback(() => setHovering(false), []);

  return (
    <>
      {!loaded && <Preloader onDone={handlePreloaderDone} />}
      <Cursor hovering={hovering} />

      <Nav onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
      <Hero started={heroStarted} onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
      <Marquee />
      <Stack />
      <Work onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
      <About onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
      <Contact onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
      <Footer />
    </>
  );
}
