import { useEffect, useRef } from 'react';

const InteractiveGrid = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Set canvas size
    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    setCanvasSize();

    // Grid configuration
    const gridSize = 35;
    const cols = Math.ceil(width / gridSize) + 1;
    const rows = Math.ceil(height / gridSize) + 1;
    const points = [];

    // Initialize grid points
    for (let i = 0; i < rows; i++) {
      points[i] = [];
      for (let j = 0; j < cols; j++) {
        points[i][j] = {
          x: j * gridSize,
          y: i * gridSize,
          originalX: j * gridSize,
          originalY: i * gridSize,
          vx: 0,
          vy: 0,
        };
      }
    }

    // Mouse move handler
    const handleMouseMove = (e) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    // Animation loop with throttling
    let lastFrame = 0;
    const animate = (timestamp) => {
      // Throttle to ~30fps for better performance
      if (timestamp - lastFrame < 33) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }
      lastFrame = timestamp;
      
      ctx.clearRect(0, 0, width, height);

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      // Update and draw grid
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          const point = points[i][j];

          // Calculate distance from mouse
          const dx = mouseX - point.originalX;
          const dy = mouseY - point.originalY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const maxDistance = 200;

          if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance;
            const angle = Math.atan2(dy, dx);
            point.vx = Math.cos(angle) * force * 40;
            point.vy = Math.sin(angle) * force * 40;
          } else {
            point.vx = 0;
            point.vy = 0;
          }

          // Apply spring physics to return to original position
          const springX = (point.originalX - point.x) * 0.1;
          const springY = (point.originalY - point.y) * 0.1;
          point.vx += springX;
          point.vy += springY;

          // Update position with damping
          point.x += point.vx * 0.3;
          point.y += point.vy * 0.3;

          // Draw connections
          if (j < cols - 1) {
            const nextPoint = points[i][j + 1];
            const gradient = ctx.createLinearGradient(
              point.x,
              point.y,
              nextPoint.x,
              nextPoint.y
            );
            
            // Create green gradient based on displacement
            const displacement = Math.sqrt(point.vx * point.vx + point.vy * point.vy);
            const intensity = Math.min(displacement / 20, 1);
            
            gradient.addColorStop(0, `rgba(34, 197, 94, ${0.15 + intensity * 0.3})`);
            gradient.addColorStop(1, `rgba(16, 185, 129, ${0.15 + intensity * 0.3})`);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(nextPoint.x, nextPoint.y);
            ctx.stroke();
          }

          if (i < rows - 1) {
            const nextPoint = points[i + 1][j];
            const gradient = ctx.createLinearGradient(
              point.x,
              point.y,
              nextPoint.x,
              nextPoint.y
            );
            
            const displacement = Math.sqrt(point.vx * point.vx + point.vy * point.vy);
            const intensity = Math.min(displacement / 20, 1);
            
            gradient.addColorStop(0, `rgba(74, 222, 128, ${0.15 + intensity * 0.3})`);
            gradient.addColorStop(1, `rgba(34, 197, 94, ${0.15 + intensity * 0.3})`);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(nextPoint.x, nextPoint.y);
            ctx.stroke();
          }

          // Draw points with minimal effects for performance
          const displacement = Math.sqrt(point.vx * point.vx + point.vy * point.vy);
          const intensity = Math.min(displacement / 20, 1);
          
          ctx.fillStyle = `rgba(255, 255, 255, ${0.15 + intensity * 0.15})`;
          ctx.beginPath();
          ctx.arc(point.x, point.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', setCanvasSize);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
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
      style={{ zIndex: 1 }}
    />
  );
};

export default InteractiveGrid;
