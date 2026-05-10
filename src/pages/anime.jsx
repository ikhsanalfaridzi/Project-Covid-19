import { animate, createScope, spring, createDraggable } from 'animejs';
import { useEffect, useRef, useState } from 'react';
import reactLogo from '../assets/Shiina Mahiru.jpg';

function anime() {
  const root = useRef(null);
  const logoRef = useRef(null);
  const scope = useRef(null);
  const [rotations, setRotations] = useState(0);

  useEffect(() => {
    // Pastikan elemen sudah ada sebelum inisialisasi
    if (!root.current || !logoRef.current) return;

    // Inisialisasi scope dengan referensi elemen DOM langsung
    scope.current = createScope({ root: root.current }).add((self) => {
      
      // 1. Animasi Loop Bounce (Scale)
      animate(logoRef.current, {
        scale: [
          { to: 1.25, ease: 'inOut(3)', duration: 200 },
          { to: 1, ease: spring({ bounce: 0.7 }) }
        ],
        loop: true,
        loopDelay: 250,
      });

      // 2. Fitur Draggable
      // Menghapus container: [0,0,0,0] karena sering memicu error jika elemen belum render sempurna
      createDraggable(logoRef.current, {
        releaseEase: spring({ bounce: 0.7 })
      });

      // 3. Register Method untuk dipanggil dari luar (handleClick)
      self.add('rotateLogo', (i) => {
        animate(logoRef.current, {
          rotate: i * 360,
          ease: 'out(4)',
          duration: 1500,
        });
      });
    });

    // Cleanup untuk mencegah duplikasi instance saat HMR atau Unmount
    return () => {
      if (scope.current) scope.current.revert();
    };
  }, []);

  const handleClick = () => {
    setRotations((prev) => {
      const newRotations = prev + 1;
      // Memanggil method yang sudah didaftarkan di dalam scope
      if (scope.current && scope.current.methods.rotateLogo) {
        scope.current.methods.rotateLogo(newRotations);
      }
      return newRotations;
    });
  };

  return (
    <div ref={root} className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-8">
      <div className="flex-1 flex items-center justify-center w-full">
        {/* logoRef dan touch-none sangat penting agar draggable lancar */}
        <img 
          ref={logoRef}
          src={reactLogo} 
          className="logo react w-32 h-32 cursor-grab active:cursor-grabbing touch-none" 
          alt="React logo" 
        />
      </div>

      <div className="mt-8">
        <fieldset className="border border-gray-600 p-4 rounded-lg">
          <legend className="px-2 text-sm text-gray-400">Controls</legend>
          <button 
            onClick={handleClick}
            className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-full font-bold transition-colors"
          >
            Rotations: {rotations}
          </button>
        </fieldset>
      </div>
    </div>
  );
}

export default anime;
