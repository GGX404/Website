import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import p5Module from 'p5';
import TOPOLOGYModule from 'vanta/dist/vanta.topology.min';
import '../index.css';
import capstoneImg from '../assets/capstone.png';
import capstoneSchematicImg from '../assets/capstone-schematic.png';
const p5 = p5Module.default || p5Module;
const TOPOLOGY = TOPOLOGYModule.default || TOPOLOGYModule;
window.p5 = p5;

export default function Capstone() {
  const vantaRef = useRef(null);
  const vantaEffectRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!vantaEffectRef.current && vantaRef.current) {
      vantaEffectRef.current = TOPOLOGY({
        el: vantaRef.current,
        p5: p5,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 2.0,
        scaleMobile: 3.0,
        color: 0x114255,
        backgroundColor: 0x000000, // Use 6 hex digits for black
      });
    }

    return () => {
      if (vantaEffectRef.current) {
        vantaEffectRef.current.destroy();
        vantaEffectRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <div ref={vantaRef} className="fixed inset-0 w-screen h-screen -z-10" />
      {/* <div className="fixed inset-0 w-screen h-screen -z-10 bg-[url('assets/image.png')]"></div> */}
      <main className="z-10 min-h-screen text-white p-8">
        <div className="flex flex-col gap-3 mx-auto my-5 pt-20">
          <div><h1 className="text-8xl font-extrabold pt-2 font-mono text-teal-500 mx-auto pb-5">Capstone</h1></div>
          <div className="flex flex-row gap-5 justify-center w-full max-md:flex-wrap">
            <div className="flex flex-col max-h-[60vh] bg-teal-700 min-w-[20vh] w-full text-center min-lg:rounded-l-4xl"><div className="text-4xl pt-2 text-ash-grey-50">What I did</div><div className="font-display p-5 text-lg">I constructed a phone lockbox with an ESP32, motor, and a custom research and fabricated pcb.</div><img src={capstoneImg} className="p-5" /></div>
            <div className="flex flex-col max-h-[60vh] bg-teal-700 min-w-[20vh] w-full text-center"><div className="text-4xl pt-2 text-ash-grey-50">What I learned</div><div className="font-display p-5 text-lg">I learned how basic to complicated circuits worked and understood basic electronic concepts. I also learned how to design, assemble, and debug my own pcb and how they integrate into electronic projects.</div><img src={capstoneSchematicImg} className="p-3 pb-5" /></div>
            <div className="flex flex-col max-h-[60vh] bg-teal-700 min-w-[20vh] w-full text-center min-lg:rounded-r-4xl"><div className="text-4xl pt-2 text-ash-grey-50">Timeline</div>to be completed when the project is actually done....</div>
          </div>
          <footer className="fixed bottom-0 left-0 w-full flex flex-row justify-center pb-2 text-air-force-blue-200/60 gap-1 mx-auto">
            <span className="flex-1 text-right">Made without AI</span>
            <span> | </span>
            <span className="flex-1 text-left">
              <a
                href="mailto:crawchase71@gmail.com"
                className="text-air-force-blue-200/90 hover:text-air-force-blue-50"
              >
                Contact
              </a>
            </span>
          </footer>
        </div>
      </main>
    </>
  );
}
