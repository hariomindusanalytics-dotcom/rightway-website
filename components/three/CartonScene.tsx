"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { cartonMaterials, type CartonVariant } from "./cartonTextures";

type CartonProps = {
  size: [number, number, number];
  variant: CartonVariant;
  position: [number, number, number];
  rotation: [number, number, number];
  spin?: number;
};

function Carton({ size, variant, position, rotation, spin = 0 }: CartonProps) {
  const logo = useLoader(THREE.ImageLoader, "/brand/rightway-logo.png");
  const sizeKey = size.join("x");
  // Keyed on the size values (not the array identity) so re-renders don't redraw textures.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const materials = useMemo(() => cartonMaterials(size, logo, variant), [sizeKey, logo, variant]);
  const ref = useRef<THREE.Mesh>(null);

  useEffect(() => () => materials.forEach((m) => { m.map?.dispose(); m.dispose(); }), [materials]);

  useFrame((_, dt) => {
    if (ref.current && spin) ref.current.rotation.y += dt * spin;
  });

  return (
    <mesh ref={ref} position={position} rotation={rotation} material={materials}>
      <boxGeometry args={size} />
    </mesh>
  );
}

/** Follows the pointer and the page scroll with eased lag. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);
    const k = 1 - Math.pow(0.002, dt);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * 0.35 + scroll * 1.1, k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.15 + scroll * 0.25, k);
    g.position.y = THREE.MathUtils.lerp(g.position.y, scroll * 0.6, k);
  });
  return <group ref={group}>{children}</group>;
}

export default function CartonScene({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [fontsReady, setFontsReady] = useState(false);

  // Carton artwork is drawn with the site font, so wait for it before building textures.
  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => alive && setFontsReady(true));
    return () => { alive = false; };
  }, []);

  // Stop rendering when the hero is off-screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas

        dpr={[1, 1.75]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0.35, 6.2], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => onReady?.()}
      >
        <ambientLight intensity={1.15} />
        <hemisphereLight args={["#ffffff", "#c6d5e6", 0.9]} />
        <directionalLight position={[3.5, 5, 4]} intensity={1.6} />
        <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#dfeaff" />
        <Suspense fallback={null}>
          {fontsReady && <Rig>
            <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.6} floatingRange={[-0.06, 0.06]}>
              <Carton size={[1.05, 1.68, 0.58]} variant="classic" position={[0.15, 0.12, 0]} rotation={[0.05, -0.55, 0.02]} spin={0.12} />
            </Float>
            <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.8} floatingRange={[-0.08, 0.08]}>
              <Carton size={[0.82, 0.82, 0.82]} variant="leaf" position={[-1.12, -0.6, -0.4]} rotation={[0.35, 0.6, -0.12]} />
            </Float>
            <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7} floatingRange={[-0.05, 0.05]}>
              <Carton size={[0.62, 1.0, 0.36]} variant="leaf" position={[1.3, 0.8, -0.9]} rotation={[-0.1, -0.9, 0.18]} />
            </Float>
          </Rig>}
        </Suspense>
        <ContactShadows position={[0, -1.35, 0]} opacity={0.32} scale={7} blur={2.6} far={3} color="#05213f" />
      </Canvas>
    </div>
  );
}
