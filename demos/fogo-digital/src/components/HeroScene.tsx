import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

/** Posição do ponteiro (mouse ou dedo) normalizada em -1..1, global à janela. */
const pointer = { x: 0, y: 0 };
function usePointerTracking() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
    };
  }, []);
}

/** Núcleo incandescente: sólido facetado + casca em wireframe + anel orbital. */
function Core({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    // inclina seguindo o ponteiro, com suavização
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, pointer.y * 0.6, 0.05);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.x * 0.9 + t * 0.15, 0.05);
    g.position.y = Math.sin(t * 0.8) * 0.12;
    if (shell.current) shell.current.rotation.y -= dt * 0.25;
    if (ring.current) ring.current.rotation.z += dt * 0.4;
    if (core.current) core.current.emissiveIntensity = 0.45 + Math.sin(t * 2.2) * 0.2;
  });

  const scale = mobile ? 0.62 : 1;
  return (
    <group ref={group} scale={scale}>
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial ref={core} color="#ff7a3d" emissive="#ff3d12" emissiveIntensity={0.45} roughness={0.28} metalness={0.55} flatShading />
      </mesh>
      <mesh ref={shell} scale={1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#FFC21A" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[2.25, 0.025, 12, 140]} />
        <meshBasicMaterial color="#FF2E88" transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, -0.4, 0]}>
        <torusGeometry args={[2.7, 0.012, 8, 160]} />
        <meshBasicMaterial color="#FF1F3D" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

/** Brasas subindo: pontos com mistura aditiva. */
function Embers({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      speeds[i] = 0.3 + Math.random() * 0.9;
    }
    return { positions, speeds };
  }, [count]);

  const texture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,240,200,1)');
    g.addColorStop(0.25, 'rgba(255,194,26,0.9)');
    g.addColorStop(0.55, 'rgba(255,90,31,0.4)');
    g.addColorStop(1, 'rgba(255,31,61,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }, []);

  useFrame((state, dt) => {
    const geo = points.current?.geometry;
    if (!geo) return;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + speeds[i] * dt;
      let x = pos.getX(i) + Math.sin(t * speeds[i] + i) * 0.003 + pointer.x * 0.002;
      if (y > 3.8) {
        y = -3.8;
        x = (Math.random() - 0.5) * 9;
      }
      pos.setXY(i, x, y);
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial map={texture} size={0.16} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function HeroScene() {
  usePointerTracking();
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    const vis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener('visibilitychange', vis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', vis);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.25} />
        <pointLight position={[4, 3, 5]} intensity={60} color="#FF5A1F" />
        <pointLight position={[-4, -2, 3]} intensity={40} color="#FF2E88" />
        <pointLight position={[0, 4, -2]} intensity={25} color="#FFC21A" />
        <group position={mobile ? [0.6, 1.95, 0] : [2.1, 0, 0]}>
          <Core mobile={mobile} />
        </group>
        <Embers count={mobile ? 70 : 180} />
      </Canvas>
    </div>
  );
}
