import { useEffect, useRef } from 'react';

const Starfield = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Star class
    class Star {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * canvas.width;
        this.size = Math.random() * 0.8;
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;
        this.twinklePhase = Math.random() * Math.PI * 2;
        // Mix of teal/cyan and white stars
        this.color = Math.random() > 0.7 ? 'rgba(20, 184, 166, ' : 'rgba(255, 255, 255, ';
      }

      update() {
        this.z -= 0.5;
        if (this.z <= 0) {
          this.reset();
          this.z = canvas.width;
        }
        this.twinklePhase += this.twinkleSpeed;
      }

      draw() {
        const x = (this.x - canvas.width / 2) * (canvas.width / this.z);
        const y = (this.y - canvas.height / 2) * (canvas.width / this.z);
        const s = this.size * (canvas.width / this.z);

        const centerX = canvas.width / 2 + x;
        const centerY = canvas.height / 2 + y;

        // Twinkle effect
        const opacity = (Math.sin(this.twinklePhase) + 1) / 2 * 0.5 + 0.2;

        // Draw star glow
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, s * 1.5);
        gradient.addColorStop(0, this.color + opacity * 0.6 + ')');
        gradient.addColorStop(1, this.color + '0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, s * 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Draw star core
        ctx.fillStyle = this.color + opacity + ')';
        ctx.beginPath();
        ctx.arc(centerX, centerY, s, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Create stars
    const stars = Array.from({ length: 400 }, () => new Star());

    // Add shooting stars
    class ShootingStar {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height * 0.5;
        this.length = Math.random() * 80 + 40;
        this.speed = Math.random() * 10 + 10;
        this.opacity = Math.random() * 0.5 + 0.5;
        this.angle = Math.PI / 4; // 45 degree angle
        this.life = 1;
      }

      update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.life -= 0.01;

        if (this.life <= 0 || this.x > canvas.width || this.y > canvas.height) {
          if (Math.random() < 0.005) { // Small chance to spawn new shooting star
            this.reset();
          }
        }
      }

      draw() {
        if (this.life <= 0) return;

        const gradient = ctx.createLinearGradient(
          this.x,
          this.y,
          this.x - Math.cos(this.angle) * this.length,
          this.y - Math.sin(this.angle) * this.length
        );
        
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity * this.life})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
          this.x - Math.cos(this.angle) * this.length,
          this.y - Math.sin(this.angle) * this.length
        );
        ctx.stroke();
      }
    }

    const shootingStars = Array.from({ length: 3 }, () => new ShootingStar());
    shootingStars.forEach(star => star.life = 0); // Start with no shooting stars

    // Animation loop
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach(star => {
        star.update();
        star.draw();
      });

      shootingStars.forEach(star => {
        star.update();
        star.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
};

export default Starfield;
