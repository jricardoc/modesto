import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { ChevronDown } from "lucide-react";

// Mouse Parallax Rig
const MouseParallaxRig = () => {
  useFrame((state) => {
    // Move camera slightly based on mouse position
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.mouse.x * 0.5,
      0.05
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.mouse.y * 0.5,
      0.05
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
};

const CircuitParticles = () => {
  return (
    <group>
      <Sparkles
        count={200}
        size={4}
        scale={10}
        speed={0.4}
        opacity={0.8}
        color="#60a5fa" // Blue-400
      />
      <Sparkles
        count={100}
        scale={12}
        size={6}
        speed={0.2}
        opacity={0.5}
        color="#3b82f6" // Blue-500
      />
    </group>
  );
};

const ElectricTorus = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.1;

      // Add subtle mouse influence
      meshRef.current.rotation.x += state.mouse.y * 0.001;
      meshRef.current.rotation.y += state.mouse.x * 0.001;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[2.5, 0.4, 100, 16]} />
        <meshStandardMaterial
          color="#1a1a1a"
          emissive="#3b82f6"
          emissiveIntensity={0.8}
          metalness={0.8}
          roughness={0.2}
          wireframe={true}
        />
      </mesh>
    </Float>
  );
};

export function Hero() {
  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const portfolioSection = document.getElementById("portfolio");
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Sky gradient background */}
      <div className="absolute inset-0 bg-neutral-950"></div>
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={2} color="#3b82f6" />
          <pointLight
            position={[-10, -10, -10]}
            intensity={1}
            color="#60a5fa"
          />
          <CircuitParticles />
          <ElectricTorus />
          <MouseParallaxRig />
        </Canvas>
      </div>
      {/* Darker Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/60 z-0 pointer-events-none"></div>{" "}
      {/* Increased opacity to 60% */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-0 pointer-events-none"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full pointer-events-none px-4 mt-12">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-block mb-6 animate-fade-in-up">
            <span className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs md:text-sm font-bold tracking-[0.2em] uppercase backdrop-blur-md">
              Alta Tensão &amp; Performance
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black text-white mb-8 tracking-tighter drop-shadow-[0_0_25px_rgba(59,130,246,0.4)]">
            RICARDO{" "}
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-300"
              style={{ textShadow: "0 0 40px rgba(59,130,246,0.6)" }}
            >
              MODESTO
            </span>
          </h1>

          <p className="text-neutral-200 max-w-2xl mx-auto text-lg md:text-2xl font-light leading-relaxed drop-shadow-md">
            Especialista em{" "}
            <strong className="text-white font-bold">Subestações</strong>,{" "}
            <strong className="text-white font-bold">Geradores</strong> e
            Sistemas Críticos.
          </p>

          <div className="mt-16 pointer-events-auto">
            <a
              href="#portfolio"
              onClick={scrollToProjects}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-lg rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.8)]"
            >
              <span className="relative z-10">VER PORTFÓLIO</span>
              <ChevronDown className="relative z-10 w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
