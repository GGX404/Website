import { StrictMode, useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import p5Module from 'p5';
import TOPOLOGYModule from 'vanta/dist/vanta.topology.min';
import './index.css';

// Unwrap .default for Vite/Rolldown and expose p5 globally for Vanta
const p5 = p5Module.default || p5Module;
const TOPOLOGY = TOPOLOGYModule.default || TOPOLOGYModule;
window.p5 = p5;

export default function Home() {
  const [vantaEffect, setVantaEffect] = useState(null);
  const vantaRef = useRef(null);

  useEffect(() => {
    if (!vantaEffect && vantaRef.current) {
      setVantaEffect(
        TOPOLOGY({
          el: vantaRef.current,
          p5: p5,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 2.0,          // Renders at 1/2 resolution (4x faster)
          scaleMobile: 3.0,    // Renders at 1/3 resolution on mobile
          color: 0x2ba4d4,           // --color-dark-teal-500 (lines)
          backgroundColor: 0x011923, // --color-ink-black-950 (backdrop)
        })
      );
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <>
      {/* Fixed full-screen background */}
      {/*<div ref={vantaRef} className="fixed inset-0 w-screen h-screen -z-10" />*/}
      <div className="fixed inset-0 w-screen h-screen -z-10 bg-ink-black-950"></div>
      {/* Scrollable page content */}
      <main className="flex flex-row z-10 min-h-screen text-white p-8 justify-center">
        <div className="flex flex-col gap-5">
        <h1 className="text-8xl font-bold pt-20 text-air-force-blue-200 font-mono">Chase Crawford</h1>
        <h1 className="text-3xl font-display text-teal-500/60 px-2">High School Student | Vancouver BC</h1>
        </div>
      </main>
    </>
  );
}
