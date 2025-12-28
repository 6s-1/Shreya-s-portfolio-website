import { useEffect, useRef, useState } from 'react';

const EyeTracker = ({ svgPath }) => {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [svgDoc, setSvgDoc] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const objectElement = containerRef.current?.querySelector('object');
    if (!objectElement) return;

    const loadSvg = () => {
      try {
        const doc = objectElement.contentDocument;
        if (doc) {
          setSvgDoc(doc);
        }
      } catch (e) {
        console.log('Could not access SVG document');
      }
    };

    objectElement.addEventListener('load', loadSvg);
    loadSvg();

    return () => objectElement.removeEventListener('load', loadSvg);
  }, []);

  useEffect(() => {
    if (!svgDoc || !containerRef.current) return;

    // Find eye elements in the SVG - adjust selectors based on your SVG structure
    const leftEye = svgDoc.querySelector('#left-eye, #Left-Eye, [id*="left"][id*="eye"], [id*="Left"][id*="Eye"]');
    const rightEye = svgDoc.querySelector('#right-eye, #Right-Eye, [id*="right"][id*="eye"], [id*="Right"][id*="Eye"]');

    if (!leftEye && !rightEye) {
      // Try finding by class or other attributes
      const allCircles = svgDoc.querySelectorAll('circle, ellipse');
      console.log('Found circles/ellipses:', allCircles.length);
    }

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const angle = Math.atan2(mousePos.y - centerY, mousePos.x - centerX);
    const distance = Math.min(Math.hypot(mousePos.x - centerX, mousePos.y - centerY) / 100, 3);

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    if (leftEye) {
      leftEye.style.transform = `translate(${moveX}px, ${moveY}px)`;
      leftEye.style.transition = 'transform 0.1s ease-out';
    }
    if (rightEye) {
      rightEye.style.transform = `translate(${moveX}px, ${moveY}px)`;
      rightEye.style.transition = 'transform 0.1s ease-out';
    }
  }, [mousePos, svgDoc]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <object
        type="image/svg+xml"
        data={svgPath}
        className="w-full h-full object-cover"
        style={{
          filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.2))",
          pointerEvents: "none",
        }}
      >
        Your browser does not support SVG.
      </object>
    </div>
  );
};

export default EyeTracker;
