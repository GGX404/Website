import {useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import p5Module from 'p5';
import TOPOLOGYModule from 'vanta/dist/vanta.topology.min';
import './index.css';

// Unwrap .default for Vite/Rolldown and expose p5 globally for Vanta
const p5 = p5Module.default || p5Module;
const TOPOLOGY = TOPOLOGYModule.default || TOPOLOGYModule;
window.p5 = p5;

export default function Four04() {
  // man i tried to seperate this and make it global but it just nuked itself
  // keep it here and copy/paste
  const [vantaEffect, setVantaEffect] = useState(null);
  const vantaRef = useRef(null);
  const navigate = useNavigate();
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
          color: 0x114255,           // --color-dark-teal-500 (lines)
          backgroundColor: 0x00000, // --color-ink-black-950 (backdrop)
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
      <div ref={vantaRef} className="fixed inset-0 w-screen h-screen -z-10" />
      {/* <div className="fixed inset-0 w-screen h-screen -z-10 bg-[url('assets/image.png')]"></div> */}
      {/* <div className="fixed inset-0 w-screen h-screen -z-10 bg-ink-black-950/60 pointer-events-none" /> */}
      {/* Scrollable page content */}
      <main className="flex flex-col z-10 min-h-screen text-white p-8">
        <div className="flex flex-col gap-3 mx-auto my-10">
        <h1 class="text-9xl mx-auto my-auto font-mono">Error 404</h1>
        <h1 class="text-6xl mx-auto">This page does not exist.</h1>
        <footer className="fixed bottom-0 left-0 w-full flex flex-row justify-center pb-2 text-air-force-blue-200/60 gap-1 mx-auto"><span className="flex-1 text-right">Made without AI</span><span> | </span><span className="flex-1 text-left"><a href="mailto:crawchase71@gmail.com" className="text-air-force-blue-200/90 hover:text-air-force-blue-50">Contact</a></span></footer>
        </div>
      </main>
    </>
  );
}
