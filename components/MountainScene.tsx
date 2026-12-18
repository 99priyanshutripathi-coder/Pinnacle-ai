'use client';

import { useRef, useMemo, useState, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

function CrystallineMountain() {
  const meshRef = useRef&lt;THREE.Mesh&gt;(null);
  const wireRef = useRef&lt;THREE.Mesh&gt;(null);

  const geometry = useMemo(() =&gt; {
    const geo = new THREE.ConeGeometry(2.2, 3.5, 6, 4);
    geo.translate(0, 0.5, 0);
    return geo;
  }, []);

  const wireGeometry = useMemo(() =&gt; {
    const geo = new THREE.ConeGeometry(2.25, 3.55, 6, 4);
    geo.translate(0, 0.5, 0);
    return geo;
  }, []);

  useFrame((state) =&gt; {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    &lt;group&gt;
      &lt;mesh ref={meshRef} geometry={geometry}&gt;
        &lt;meshPhysicalMaterial
          color="#0a1628"
          metalness={0.3}
          roughness={0.15}
          transmission={0.6}
          thickness={1.5}
          ior={2.2}
          envMapIntensity={1.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.85}
        /&gt;
      &lt;/mesh&gt;
      &lt;mesh ref={wireRef} geometry={wireGeometry}&gt;
        &lt;meshBasicMaterial
          color="#00e5ff"
          wireframe
          transparent
          opacity={0.25}
        /&gt;
      &lt;/mesh&gt;
      &lt;mesh position={[0, -1.3, 0]} rotation={[-Math.PI / 2, 0, 0]}&gt;
        &lt;circleGeometry args={[3, 6]} /&gt;
        &lt;meshBasicMaterial color="#001a33" transparent opacity={0.4} /&gt;
      &lt;/mesh&gt;
    &lt;/group&gt;
  );
}

function CircuitLines() {
  const linesRef = useRef&lt;THREE.Group&gt;(null);

  const circuits = useMemo(() =&gt; {
    const lines: Array&lt;{ points: [number, number, number][]; color: string }&gt; = [];
    for (let i = 0; i &lt; 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const r = 1.8 + Math.random() * 0.8;
      const pts: [number, number, number][] = [];
      for (let j = 0; j &lt; 5; j++) {
        const t = j / 4;
        const a = angle + t * 0.5;
        const cr = r * (1 - t * 0.3);
        pts.push([
          Math.cos(a) * cr,
          -1 + t * 3,
          Math.sin(a) * cr,
        ]);
      }
      lines.push({ points: pts, color: i % 2 === 0 ? '#00e5ff' : '#0066ff' });
    }
    return lines;
  }, []);

  useFrame((state) =&gt; {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    &lt;group ref={linesRef}&gt;
      {circuits.map((line, i) =&gt; (
        &lt;line key={i}&gt;
          &lt;bufferGeometry&gt;
            &lt;bufferAttribute
              attach="attributes-position"
              array={new Float32Array(line.points.flat())}
              count={line.points.length}
              itemSize={3}
            /&gt;
          &lt;/bufferGeometry&gt;
          &lt;lineBasicMaterial color={line.color} transparent opacity={0.4} linewidth={1} /&gt;
        &lt;/line&gt;
      ))}
    &lt;/group&gt;
  );
}

function Particles() {
  const pointsRef = useRef&lt;THREE.Points&gt;(null);
  const count = 120;

  const [positions, sizes] = useMemo(() =&gt; {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i &lt; count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const r = 2.5 + Math.random() * 3;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = (Math.random() - 0.3) * 4;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      sz[i] = Math.random() * 2 + 0.5;
    }
    return [pos, sz];
  }, []);

  useFrame((state) =&gt; {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    }
  });

  return (
    &lt;points ref={pointsRef}&gt;
      &lt;bufferGeometry&gt;
        &lt;bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        /&gt;
        &lt;bufferAttribute
          attach="attributes-size"
          array={sizes}
          count={count}
          itemSize={1}
        /&gt;
      &lt;/bufferGeometry&gt;
      &lt;pointsMaterial
        size={0.03}
        color="#00e5ff"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      /&gt;
    &lt;/points&gt;
  );
}

function SceneWithParallax() {
  const groupRef = useRef&lt;THREE.Group&gt;(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handlePointerMove = useCallback((e: THREE.Event) => {
    setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    });
  }, []);

  useFrame((state) =&gt; {
    if (groupRef.current) {
      groupRef.current.rotation.y += (mouse.x * 0.15 - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-mouse.y * 0.1 - groupRef.current.rotation.x) * 0.05;
    }
  });

  return (
    &lt;group ref={groupRef} onPointerMove={handlePointerMove}&gt;
      &lt;CrystallineMountain /&gt;
      &lt;CircuitLines /&gt;
      &lt;Particles /&gt;
      &lt;ambientLight intensity={0.15} color="#0a1628" /&gt;
      &lt;directionalLight
        position={[5, 8, 5]}
        intensity={1.5}
        color="#00e5ff"
        castShadow
      /&gt;
      &lt;directionalLight
        position={[-3, 4, -5]}
        intensity={0.8}
        color="#0044ff"
      /&gt;
      &lt;pointLight position={[0, 3, 0]} intensity={2} color="#00e5ff" distance={8} decay={2} /&gt;
      &lt;pointLight position={[2, -1, 3]} intensity={1} color="#0066ff" distance={6} decay={2} /&gt;
      &lt;Environment preset="night" /&gt;
    &lt;/group&gt;
  );
}

export default function MountainScene() {
  return (
    &lt;div
      className="mountain-stage r3f-stage"
      aria-label="Interactive three-dimensional crystalline mountain representing the PINNACLE AI brand"
    &gt;
      &lt;div className="hero-grid-glow" /&gt;
      &lt;Canvas
        camera={{ position: [0, 1, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ position: 'absolute', inset: 0 }}
      &gt;
        &lt;SceneWithParallax /&gt;
      &lt;/Canvas&gt;
      &lt;div className="float-label label-one"&gt;&lt;span className="tiny-dot" /&gt; INTELLIGENCE &lt;b&gt;01&lt;/b&gt;&lt;/div&gt;
      &lt;div className="float-label label-two"&gt;&lt;span className="tiny-dot" /&gt; AUTOMATION &lt;b&gt;02&lt;/b&gt;&lt;/div&gt;
      &lt;div className="float-label label-three"&gt;&lt;span className="tiny-dot" /&gt; GROWTH &lt;b&gt;03&lt;/b&gt;&lt;/div&gt;
      &lt;div className="scene-coordinate"&gt;30° 42' N &amp;nbsp; / &amp;nbsp; NEXT FRONTIER&lt;/div&gt;
    &lt;/div&gt;
  );
          }
