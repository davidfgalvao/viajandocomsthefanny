import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

function Orbs({ mx, my }: { mx: { get: () => number }; my: { get: () => number } }) {
  const group = useRef<Group>(null);
  const a = useRef<Mesh>(null);
  const b = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = t * 0.15 + mx.get() * 0.5;
      group.current.rotation.x = my.get() * 0.35;
    }
    if (a.current) a.current.position.y = Math.sin(t * 0.8) * 0.15;
    if (b.current) b.current.position.y = Math.cos(t * 0.7) * 0.2;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        <Sphere ref={a} args={[1.15, 64, 64]} position={[0, 0.1, 0]}>
          <MeshDistortMaterial
            color="#7c3aed"
            attach="material"
            distort={0.38}
            speed={2.2}
            roughness={0.2}
            metalness={0.35}
          />
        </Sphere>
      </Float>
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1}>
        <Sphere ref={b} args={[0.55, 48, 48]} position={[1.35, 0.55, 0.4]}>
          <MeshDistortMaterial
            color="#22d3ee"
            attach="material"
            distort={0.45}
            speed={2.8}
            roughness={0.15}
            metalness={0.4}
          />
        </Sphere>
      </Float>
      <Sphere args={[0.28, 32, 32]} position={[-1.2, -0.5, 0.6]}>
        <meshStandardMaterial color="#f5d0fe" emissive="#a78bfa" emissiveIntensity={0.4} />
      </Sphere>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 4, 2]} intensity={1.2} color="#e9d5ff" />
      <pointLight position={[-3, -1, 2]} intensity={1.4} color="#22d3ee" />
    </group>
  );
}

export function HeroScene() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [12, -12]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  return (
    <motion.div
      className="relative h-[340px] w-full [perspective:1000px] sm:h-[420px] lg:h-[480px]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        className="glass absolute inset-0 overflow-hidden rounded-[2rem]"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.25),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(34,211,238,0.18),transparent_45%)]" />
        <Suspense fallback={null}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 4.2], fov: 42 }}
            gl={{ antialias: true, alpha: true }}
            className="!absolute inset-0"
          >
            <Orbs mx={mx} my={my} />
          </Canvas>
        </Suspense>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5">
          <div className="glass rounded-2xl p-3">
            <img
              src="/logo-viajando-com-sthefanny.png"
              alt="Logo Viajando com Sthefanny"
              className="mx-auto h-auto w-full max-w-[220px] rounded-xl"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
