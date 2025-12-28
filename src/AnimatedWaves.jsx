import { useEffect, useRef } from 'react';

const AnimatedWaves = () => {
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    let time = 0;

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    setCanvasSize();

    // Wave configuration
    const waves = [
      { amplitude: 60, frequency: 0.002, speed: 0.02, offset: 0, color: 'rgba(139, 92, 246, 0.4)' },
      { amplitude: 70, frequency: 0.0015, speed: 0.015, offset: height * 0.15, color: 'rgba(59, 130, 246, 0.35)' },
      { amplitude: 50, frequency: 0.0025, speed: 0.025, offset: height * 0.3, color: 'rgba(168, 85, 247, 0.3)' },
    ];

    const drawWave = (wave, phase) => {
      ctx.beginPath();
      ctx.moveTo(0, height);

      for (let x = 0; x <= width; x += 5) {
        const y = wave.offset + height * 0.3 + 
          Math.sin(x * wave.frequency + phase) * wave.amplitude +
          Math.sin(x * wave.frequency * 1.5 + phase * 1.3) * (wave.amplitude * 0.5);
        
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();

      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, wave.color);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.5;

      waves.forEach(wave => {
        drawWave(wave, time * wave.speed);
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', setCanvasSize);
    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 3 }}
    />
  );
};

export default AnimatedWaves;
