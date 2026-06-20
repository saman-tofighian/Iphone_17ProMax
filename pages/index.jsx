import Model from '@/components/Model';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { Toaster, toast } from 'sonner';
import * as THREE from 'three';

const COLORS = [
  { name: 'Desert Titanium', value: '#DD713B', glow: '#DD713B' },
  { name: 'Space Black Titanium', value: '#383D51', glow: '#383D51' },
  { name: 'Silver Titanium', value: '#D5D5D3', glow: '#D5D5D3' },
];

export default function Home() {
  const [color, setColor] = useState(COLORS[0].value);
  const panelRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      panelRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.2 }
    );
  }, []);

  const handleColorChange = (newColor) => {
    setColor(newColor.value);
    toast.success(`Finish changed to ${newColor.name}`, {
      duration: 2000,
    });
  };

  return (
    <main className='relative bg-[#1e1d1dc6] w-screen h-screen overflow-hidden font-sans antialiased'>
      <Toaster position='top-center' theme='dark' closeButton />

      <div className='absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.03),transparent_60%)]' />

      <div className='w-full h-full'>
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 35 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.3,
          }}
        >
          <Model color={color} />
        </Canvas>
      </div>

      <div className='top-12 left-12 z-10 absolute pointer-events-none'>
        <h1 className='font-semibold text-white text-5xl tracking-tight'>
          iPhone 17 Pro Max
        </h1>
        <p className='mt-3 font-medium text-white/40 text-lg tracking-wide'>
          Titanium. Precision. Performance.
        </p>
      </div>

      <div
        ref={panelRef}
        className='bottom-10 left-1/2 z-10 absolute px-4 w-full max-w-md -translate-x-1/2'
      >
        <div className='flex flex-col items-center bg-black/40 shadow-2xl backdrop-blur-xl p-4 border border-white/10 rounded-3xl'>
          <p className='mb-3 font-bold text-[10px] text-white/30 uppercase tracking-[0.3em]'>
            Select Finish
          </p>

          <div className='flex justify-center items-center gap-4 bg-white/5 p-1.5 rounded-2xl w-full'>
            {COLORS.map((c) => {
              const isActive = color === c.value;
              return (
                <button
                  key={c.value}
                  onClick={() => handleColorChange(c)}
                  className={`group relative flex items-center justify-center p-2 rounded-xl transition-all duration-300 ${
                    isActive ? 'bg-white/10 scale-105' : 'hover:bg-white/5'
                  }`}
                  title={c.name}
                >
                  <div
                    className='relative border border-white/20 rounded-full w-6 h-6 group-hover:scale-110 transition-transform duration-300'
                    style={{
                      background: c.value,
                      boxShadow: isActive ? `0 0 15px ${c.glow}aa` : 'none',
                    }}
                  >
                    {isActive && (
                      <div className='absolute inset-0.5 border-2 border-black rounded-full' />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
