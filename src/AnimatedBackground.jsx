import { useEffect, useRef } from 'react';

const AnimatedBackground = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden" style={{ zIndex: 0 }}>
      {/* Animated gradient meshes - very subtle */}
      <div className="absolute inset-0">
        {/* Gradient orb 1 */}
        <div
          className="absolute w-[800px] h-[800px] rounded-full opacity-5 blur-3xl animate-float-slow"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0) 70%)',
            top: '-10%',
            left: '-10%',
            animation: 'float-1 20s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
        
        {/* Gradient orb 2 */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-5 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0) 70%)',
            top: '20%',
            right: '-5%',
            animation: 'float-2 18s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
        
        {/* Gradient orb 3 */}
        <div
          className="absolute w-[700px] h-[700px] rounded-full opacity-5 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, rgba(236, 72, 153, 0) 70%)',
            bottom: '-10%',
            left: '20%',
            animation: 'float-3 22s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <style jsx>{`
        @keyframes float-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(100px, -80px) scale(1.1);
          }
          66% {
            transform: translate(-50px, 100px) scale(0.9);
          }
        }

        @keyframes float-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-120px, 80px) scale(0.95);
          }
          66% {
            transform: translate(80px, -60px) scale(1.05);
          }
        }

        @keyframes float-3 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(90px, 70px) scale(1.08);
          }
          66% {
            transform: translate(-100px, -50px) scale(0.92);
          }
        }

        @keyframes float-4 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-70px, -90px) scale(0.88);
          }
          66% {
            transform: translate(110px, 60px) scale(1.12);
          }
        }

        @keyframes float-5 {
          0%, 100% {
            transform: translate(0, 0) scale(1) rotate(0deg);
          }
          50% {
            transform: translate(50px, 50px) scale(1.1) rotate(5deg);
          }
        }
      `}</style>
    </div>
  );
};

export default AnimatedBackground;
