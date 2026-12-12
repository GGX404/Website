import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import p5Module from 'p5';
import TOPOLOGYModule from 'vanta/dist/vanta.topology.min';
import '../index.css';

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
      <main className="flex flex-col z-10 min-h-screen text-white p-8">
        <div className="flex flex-col gap-3 mx-auto my-5 pt-20">
          <div><h1 className="text-8xl font-extrabold pt-2 font-mono text-beige-500">Capstone</h1></div>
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
