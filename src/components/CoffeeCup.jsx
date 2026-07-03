import { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

const CoffeeCup = () => {
  const cupRef = useRef();
  const steamGroupRef = useRef();

  // Load SVG texture
  const texture = useLoader(THREE.TextureLoader, 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="%23ffffff" d="M10 0a2 2 0 00-2 2v4a1 1 0 002 0V2a2 2 0 00-2-2zm0 14a2 2 0 002-2v-4a1 1 0 00-2 0v4a2 2 0 002-2z"/></svg>');

  // Animation
  useFrame((state, delta) => {
    if (cupRef.current) {
      cupRef.current.rotation.y += 0.001 * delta * 60;
      
      // Smoothly tilt cup toward mouse pointer
      cupRef.current.rotation.x = THREE.MathUtils.lerp(cupRef.current.rotation.x, -state.pointer.y * 0.45, 0.08 * delta * 60);
      cupRef.current.rotation.z = THREE.MathUtils.lerp(cupRef.current.rotation.z, state.pointer.x * 0.45, 0.08 * delta * 60);
    }

    if (steamGroupRef.current) {
      steamGroupRef.current.children.forEach((particle) => {
        particle.position.y += 0.01 * delta * 60;
        particle.scale.x += 0.0005 * delta * 60;
        particle.scale.y += 0.0005 * delta * 60;

        if (particle.material) {
          particle.material.opacity -= 0.005 * delta * 60;

          // Reset particle when it goes too high or fades out
          if (particle.position.y > 2 || particle.material.opacity <= 0) {
            particle.position.set(
              (Math.random() - 0.5) * 0.3,
              0.6,
              (Math.random() - 0.5) * 0.3
            );
            particle.scale.set(0.1, 0.1, 0.1);
            particle.material.opacity = 0.6;
          }
        }
      });
    }
  });

  return (
    <group ref={cupRef} rotation={[0, 0, 0]}>
      {/* Coffee cup */}
      <mesh>
        <cylinderGeometry args={[0.4, 0.35, 0.6, 32]} />
        <meshStandardMaterial color="#4b2e2a" />
      </mesh>

      {/* Coffee liquid */}
      <mesh position={[0, 0.29, 0]}>
        <cylinderGeometry args={[0.38, 0.33, 0.02, 32]} />
        <meshStandardMaterial color="#3e2723" />
      </mesh>

      {/* Steam */}
      <group ref={steamGroupRef}>
        {Array.from({ length: 8 }).map((_, index) => (
          <sprite
            key={index}
            position={[
              (Math.random() - 0.5) * 0.3,
              0.6 + Math.random() * 0.5,
              (Math.random() - 0.5) * 0.3
            ]}
            scale={[0.1, 0.1, 0.1]}
          >
            <spriteMaterial
              attach="material"
              map={texture}
              transparent
              opacity={0.6}
              color="#ffffff"
            />
          </sprite>
        ))}
      </group>

      {/* Saucer */}
      <mesh position={[0, -0.31, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.05, 32]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
    </group>
  );
};

export default CoffeeCup;