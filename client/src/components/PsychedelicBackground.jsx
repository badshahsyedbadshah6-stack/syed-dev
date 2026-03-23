import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

function ParticleSwarm({ mousePosition }) {
  const ref = useRef();
  
  // Generate random points in a sphere radius
  const positions = useMemo(() => {
    const count = 7000;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(Math.random() * 2 - 1);
        const r = Math.cbrt(Math.random()) * 18; // radius
        pos[i*3] = r * Math.sin(phi) * Math.cos(theta);
        pos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
        pos[i*3+2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    
    // Base constant rotation
    ref.current.rotation.x -= delta * 0.05;
    ref.current.rotation.y -= delta * 0.08;
    
    // Map mouse position to WebGL coordinates (-1 to 1)
    const targetX = (mousePosition.x / window.innerWidth) * 2 - 1;
    const targetY = -(mousePosition.y / window.innerHeight) * 2 + 1;
    
    // Inertial sway based on mouse pointer
    ref.current.rotation.x += (targetY * 0.2 - ref.current.rotation.x) * 0.02;
    ref.current.rotation.y += (targetX * 0.2 - ref.current.rotation.y) * 0.02;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#06FFB4"
          size={0.06}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      {/* Accompanying pink particle layer for depth */}
      <Points positions={positions} stride={3} frustumCulled={false} scale={0.7}>
        <PointMaterial
          transparent
          color="#FF006E"
          size={0.08}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

const PsychedelicBackground = ({ children }) => {
  const [mousePosition, setMousePosition] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  return (
    <div 
      className="relative min-h-screen overflow-hidden bg-[#02000a]"
      onMouseMove={(e) => setMousePosition({ x: e.clientX, y: e.clientY })}
    >
      <div className="absolute inset-0 z-0 opacity-80">
        <Canvas camera={{ position: [0, 0, 15] }}>
           <ambientLight intensity={0.5} />
           <ParticleSwarm mousePosition={mousePosition} />
        </Canvas>
      </div>
      
      {/* Animated holographic gradient overlays for deep quantum vibe */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <motion.div
          className="absolute inset-0 opacity-30 mix-blend-screen"
          style={{
            background: 'linear-gradient(45deg, rgba(255,0,110,0.6), rgba(131,56,236,0.5), rgba(58,134,255,0.6))',
            backgroundSize: '400% 400%'
          }}
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-30">
        {children}
      </div>
    </div>
  );
};

export default PsychedelicBackground;
