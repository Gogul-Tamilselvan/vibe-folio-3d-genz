
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      
      const x = (clientX - left) / width - 0.5;
      const y = (clientY - top) / height - 0.5;
      
      containerRef.current.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    };
    
    const container = containerRef.current;
    
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <section id="hero" className="min-h-[90vh] relative flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#051a20] via-[#092e34] to-[#051a20]"></div>
      
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 -z-5">
        {isMounted && (
          <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={0.3} />
            <Sphere visible args={[1, 100, 200]} scale={2.5} position={[2.5, 0, 0]}>
              <MeshDistortMaterial
                color="#00e5ff"
                attach="material"
                distort={0.3}
                speed={2}
                roughness={0.4}
                metalness={0.8}
                opacity={0.15}
                transparent={true}
              />
            </Sphere>
            <Sphere visible args={[1, 100, 200]} scale={1.5} position={[-2.5, -1, -2]}>
              <MeshDistortMaterial
                color="#20c997"
                attach="material"
                distort={0.4}
                speed={1.5}
                roughness={0.2}
                metalness={0.8}
                opacity={0.15}
                transparent={true}
              />
            </Sphere>
            <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
          </Canvas>
        )}
      </div>
      
      {/* Animated background elements */}
      <div className="absolute top-1/4 -right-20 w-64 h-64 rounded-full blur-3xl opacity-20 bg-genz-teal animate-float"></div>
      <div className="absolute bottom-1/4 -left-20 w-72 h-72 rounded-full blur-3xl opacity-20 bg-genz-cyan animate-bounce-slow"></div>
      
      {/* 3D Cube */}
      <div className="absolute -left-10 top-1/3 opacity-40 animate-spin-3d" style={{ transformStyle: 'preserve-3d', perspective: '800px' }}>
        <div className="w-16 h-16 absolute bg-genz-teal/30 backdrop-blur-sm border border-genz-teal/50" style={{ transform: 'translateZ(8px)' }}></div>
        <div className="w-16 h-16 absolute bg-genz-teal/30 backdrop-blur-sm border border-genz-teal/50" style={{ transform: 'rotateY(90deg) translateZ(8px)' }}></div>
        <div className="w-16 h-16 absolute bg-genz-teal/30 backdrop-blur-sm border border-genz-teal/50" style={{ transform: 'rotateY(180deg) translateZ(8px)' }}></div>
        <div className="w-16 h-16 absolute bg-genz-teal/30 backdrop-blur-sm border border-genz-teal/50" style={{ transform: 'rotateY(-90deg) translateZ(8px)' }}></div>
        <div className="w-16 h-16 absolute bg-genz-teal/30 backdrop-blur-sm border border-genz-teal/50" style={{ transform: 'rotateX(90deg) translateZ(8px)' }}></div>
        <div className="w-16 h-16 absolute bg-genz-teal/30 backdrop-blur-sm border border-genz-teal/50" style={{ transform: 'rotateX(-90deg) translateZ(8px)' }}></div>
      </div>
      
      {/* Floating 3D Objects */}
      <div className="absolute right-10 bottom-20 animate-float" style={{ animationDelay: '0.5s', transformStyle: 'preserve-3d' }}>
        <div className="w-20 h-20 backdrop-blur-lg" style={{ transform: 'rotateX(45deg) rotateY(45deg)', transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 bg-genz-cyan/10 border border-genz-cyan/30" style={{ transform: 'translateZ(10px)' }}></div>
          <div className="absolute inset-0 bg-genz-cyan/10 border border-genz-cyan/30" style={{ transform: 'rotateY(90deg) translateZ(10px)' }}></div>
          <div className="absolute inset-0 bg-genz-cyan/10 border border-genz-cyan/30" style={{ transform: 'rotateY(180deg) translateZ(10px)' }}></div>
          <div className="absolute inset-0 bg-genz-cyan/10 border border-genz-cyan/30" style={{ transform: 'rotateY(-90deg) translateZ(10px)' }}></div>
          <div className="absolute inset-0 bg-genz-cyan/10 border border-genz-cyan/30" style={{ transform: 'rotateX(90deg) translateZ(10px)' }}></div>
          <div className="absolute inset-0 bg-genz-cyan/10 border border-genz-cyan/30" style={{ transform: 'rotateX(-90deg) translateZ(10px)' }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 z-10 py-12">
        <div 
          ref={containerRef}
          className="max-w-3xl mx-auto transition-all duration-200 ease-out"
        >
          <h4 className="text-orange-600 font-medium mb-4 animate-fade-in">WEB DESIGNER & DEVELOPER</h4>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
            Building <span className="text-gradient">Digital Journeys</span> That Demand Attention
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl animate-fade-in" style={{ animationDelay: '400ms' }}>
            Merging design and development to craft digital experiences that don't just perform — they leave a mark..
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '600ms' }}>
            <a 
              href="#projects" 
              className="inline-flex items-center bg-genz-teal text-white px-6 py-3 rounded-lg hover:bg-genz-teal/80 transition-all group neo-glow"
            >
              View My Work
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center border border-white/20 bg-white/5 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-all"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center">
          <span className="text-white/60 text-sm mb-2">Scroll Down</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
