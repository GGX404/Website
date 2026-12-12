import {useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import p5Module from 'p5';
import TOPOLOGYModule from 'vanta/dist/vanta.topology.min';
import './index.css';

// Unwrap .default for Vite/Rolldown and expose p5 globally for Vanta
const p5 = p5Module.default || p5Module;
const TOPOLOGY = TOPOLOGYModule.default || TOPOLOGYModule;
window.p5 = p5;

export default function Home() {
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
        <div className="flex flex-col gap-3 mx-auto my-5">
        <h1 className="bg-[url('assets/3920.jpg')] bg-cover bg-center bg-clip-text text-transparent text-8xl font-extrabold pt-2 font-mono">Chase Crawford</h1>
        <h1 className="text-3xl font-display text-air-force-blue-300 px-2">High School Student | Vancouver BC</h1>
        <hr className="border-air-force-blue-600 border-2 w-[50%] mx-auto my-3"></hr>
        <h1 className="font-mono text-4xl text-air-force-blue-500 mx-auto py-5 font-semibold">Projects</h1>
        <div className="flex flex-row flex-wrap justify-between mx-auto p-5 text-right gap-5">
          <div className="flex flex-col-reverse justify-baseline content-b w-107 h-60 rounded-2xl bg-cover bg-center bg-no-repeat bg-[url('assets/larpatime.png')]"><div className="flex flex-row-reverse px-2 pb-2 justify-between text-air-force-blue-200 bg-air-force-blue-900/60 pt-2 rounded-b-2xl"><button className="px-2 py-1 border-2 border-air-force-blue-500 rounded-xl bg-air-foce-blue-950/40 hover:bg-air-force-blue-950 hover:text-air-force-blue-300" onClick={() => navigate('/projects/larpatime')}>View Project</button><span className="px-1 py-1 font-display font-semibold text-xl">Larpatime</span></div></div>
          <div className="flex flex-col-reverse justify-baseline content-b w-107 h-60 rounded-2xl bg-cover bg-center bg-no-repeat bg-[url('assets/capstone.png')]"><div className="flex flex-row-reverse px-2 pb-2 justify-between text-air-force-blue-200 bg-air-force-blue-900/60 pt-2 rounded-b-2xl"><button className="px-2 py-1 border-2 border-air-force-blue-500 rounded-xl bg-air-foce-blue-950/40 hover:bg-air-force-blue-950 hover:text-air-force-blue-300" onClick={() => navigate('/projects/capstone')}>View Project</button><span className="px-1 py-1 font-display font-semibold text-xl">Capstone</span></div></div>
        </div>
        <footer className="fixed bottom-0 left-0 w-full flex flex-row justify-center pb-2 text-air-force-blue-200/60 gap-1 mx-auto"><span className="flex-1 text-right">Made without AI</span><span> | </span><span className="flex-1 text-left"><a href="mailto:crawchase71@gmail.com" className="text-air-force-blue-200/90 hover:text-air-force-blue-50">Contact</a></span></footer>
        </div>
      </main>
    </>
  );
}
