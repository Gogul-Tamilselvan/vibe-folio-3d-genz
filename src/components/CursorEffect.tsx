
import { useEffect, useState } from 'react';

const CursorEffect = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);
    
    const handleLinkHoverIn = () => setLinkHovered(true);
    const handleLinkHoverOut = () => setLinkHovered(false);
    
    // Hide cursor when it leaves the window
    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);
    
    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);
    
    // Add event listeners to all links and buttons
    const links = document.querySelectorAll('a, button');
    links.forEach(link => {
      link.addEventListener('mouseenter', handleLinkHoverIn);
      link.addEventListener('mouseleave', handleLinkHoverOut);
    });
    
    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
      
      links.forEach(link => {
        link.removeEventListener('mouseenter', handleLinkHoverIn);
        link.removeEventListener('mouseleave', handleLinkHoverOut);
      });
    };
  }, []);

  const cursorClasses = `fixed pointer-events-none z-[9999] rounded-full transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference transition-transform duration-300 ease-out ${hidden ? 'opacity-0' : 'opacity-100'}`;

  return (
    <>
      {/* Main dot */}
      <div 
        className={`${cursorClasses} bg-white h-3 w-3 transition-transform duration-300`}
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${clicked ? 0.5 : 1})` 
        }}
      />
      
      {/* Circle around cursor */}
      <div 
        className={`${cursorClasses} border-2 border-white bg-transparent transition-all duration-300`}
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          width: linkHovered ? '60px' : '30px',
          height: linkHovered ? '60px' : '30px',
          transform: `translate(-50%, -50%) scale(${clicked ? 0.8 : 1})`,
          opacity: hidden ? 0 : 0.5
        }}
      />
    </>
  );
};

export default CursorEffect;
