import { animate, createScope, spring, createDraggable } from 'animejs';
import { useEffect, useRef, useState } from 'react';
import reactLogo from '../assets/Shiina Mahiru.jpg';

export default function anime() {
  const root = useRef(null);
  const logoRef = useRef(null);
  const scope = useRef(null);
  const [rotations, setRotations] = useState(0);

  useEffect(() => {
    if (!root.current || !logoRef.current) return;

    scope.current = createScope({ root: root.current }).add((self) => {

      animate(logoRef.current, {
        scale: [
          { to: 1.25, ease: 'inOut(3)', duration: 200 },
          { to: 1, ease: spring({ bounce: 0.7 }) }
        ],
        loop: true,
        loopDelay: 250,
      });

      createDraggable(logoRef.current, {
        releaseEase: spring({ bounce: 0.7 })
      });

      self.add('rotateLogo', (i) => {
        animate(logoRef.current, {
          rotate: i * 360,
          ease: 'out(4)',
          duration: 1500,
        });
      });
    });

    return () => {
      if (scope.current) scope.current.revert();
    };
  }, []);

  const handleClick = () => {
    setRotations((prev) => {
      const newRotations = prev + 1;
      if (scope.current && scope.current.methods.rotateLogo) {
        scope.current.methods.rotateLogo(newRotations);
      }
      return newRotations;
    });
  };

  return (
    <div ref={root} className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-8">
      <div className="flex-1 flex items-center justify-center w-full">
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

