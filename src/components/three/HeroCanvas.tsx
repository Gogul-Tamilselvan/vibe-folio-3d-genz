
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import '../../../src/types/three-types.d';

const HeroCanvas = () => {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <Canvas className="absolute inset-0 -z-10">
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Suspense fallback={null}>
        <group ref={groupRef}>
          <Sphere args={[1, 100, 200]} scale={2.4} position={[0, 0, 0]}>
            <MeshDistortMaterial
              color="#9b87f5"
              attach="material"
              distort={0.6}
              speed={1.5}
              roughness={0.5}
            />
          </Sphere>
        </group>
        <OrbitControls enableZoom={false} autoRotate={true} rotateSpeed={0.5} />
      </Suspense>
    </Canvas>
  );
};

export default HeroCanvas;
