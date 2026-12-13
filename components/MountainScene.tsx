
'use client';

import { useState } from 'react';

/** Lightweight, dependency-free 3D brand scene. It degrades gracefully on touch/reduced-motion devices. */
export default function MountainScene() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -9, y: x * 12 });
  }

  return (
    <div
      className="mountain-stage"
      onPointerMove={move}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      aria-label="Interactive three-dimensional geometric mountain representing the PINNACLE AI brand"
    >
      <div className="hero-grid-glow" />
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      <div className="mountain-halo" />

      <div className="scene-depth" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
        <div className="mountain">
          <div className="face face-left" />
          <div className="face face-right" />
          <div className="ridge" />
          <div className="peak-light" />
          <div className="mountain-wire wire-one" />
          <div className="mountain-wire wire-two" />
        </div>
        <div className="mountain-base" />
      </div>

      <div className="float-label label-one"><span className="tiny-dot" /> INTELLIGENCE <b>01</b></div>
      <div className="float-label label-two"><span className="tiny-dot" /> AUTOMATION <b>02</b></div>
      <div className="float-label label-three"><span className="tiny-dot" /> GROWTH <b>03</b></div>

      <div className="particle p1" />
      <div className="particle p2" />
      <div className="particle p3" />
      <div className="particle p4" />
      <div className="scene-coordinate">30° 42' N &nbsp; / &nbsp; NEXT FRONTIER</div>
    </div>
  );
}
