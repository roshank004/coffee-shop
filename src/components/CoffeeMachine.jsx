import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export const CoffeeMachine = () => {
  const groupRef = useRef();
  const steamGroupRef = useRef();

  // Steam particles state in ref to avoid re-renders
  const steamParticles = useRef([
    { id: 1, pos: [0.25, 0.25, 0], scaleY: 1, opacity: 0.6 },
    { id: 2, pos: [0.25 + 0.05, 0.35, -0.05], scaleY: 1.2, opacity: 0.4 },
    { id: 3, pos: [0.25 - 0.05, 0.3, 0.05], scaleY: 0.8, opacity: 0.5 },
  ]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const elapsed = state.clock.getElapsedTime();

    // Rotate dynamically based on page scroll coordinates + time oscillation
    const scrollRotation = typeof window !== 'undefined' ? window.scrollY * 0.0035 : 0;
    groupRef.current.rotation.y = scrollRotation + Math.sin(elapsed * 0.25) * 0.08;

    // Animate steam particles
    if (steamGroupRef.current) {
      steamGroupRef.current.children.forEach((steam) => {
        steam.position.y += 0.003 * delta * 60;
        steam.scale.y += 0.001 * delta * 60;
        // Access material properly
        if (steam.material) {
          steam.material.opacity -= 0.002 * delta * 60;

          if (steam.material.opacity <= 0) {
            steam.position.y = 0.25;
            steam.position.x = 0.25 + (Math.random() - 0.5) * 0.1;
            steam.position.z = (Math.random() - 0.5) * 0.1;
            steam.scale.y = 0.5 + Math.random();
            steam.material.opacity = 0.6;
          }
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main body */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.8, 0.6, 0.4]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>

      {/* Water tank */}
      <mesh position={[-0.25, 0.6, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 16]} />
        <meshStandardMaterial color="#ffffff" opacity={0.8} transparent />
      </mesh>

      {/* Cup area */}
      <mesh position={[0.25, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 32]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Steam Group */}
      <group ref={steamGroupRef}>
        {steamParticles.current.map((particle) => (
          <mesh key={particle.id} position={particle.pos}>
            <cylinderGeometry args={[0.01, 0.02, 0.15, 8]} />
            <meshStandardMaterial color="#ffffff" opacity={particle.opacity} transparent />
          </mesh>
        ))}
      </group>
    </group>
  );
};