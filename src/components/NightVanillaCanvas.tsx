import { useEffect, useRef } from 'react';
import { createMeadow, type MeadowOptions } from '../lib/meadow';

interface NightVanillaCanvasProps {
  readonly id: string;
  readonly className: string;
  readonly options: MeadowOptions;
}

export function NightVanillaCanvas({ id, className, options }: NightVanillaCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const controller = createMeadow(canvas, options);
    return () => {
      controller.destroy();
    };
  }, [options]);

  return (
    <div className={className} aria-hidden="true">
      <canvas id={id} ref={canvasRef} />
    </div>
  );
}
