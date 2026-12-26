import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../../animations/variants';
import { useMouseParallax } from '../../hooks/useMouseParallax';

export function PageHeroVisual({ variant = 'services' }) {
  const offset = useMouseParallax(14);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.12, ease: EASE_PREMIUM }}
      className="relative mx-auto flex h-72 w-full max-w-md items-center justify-center sm:h-80 lg:h-96 lg:max-w-none"
      style={{ perspective: 1200 }}
    >
      {/* Soft ambient emerald + lime radial aura */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-[#185A38]/30 via-[#C8FF00]/35 to-transparent blur-3xl"
      />

      {/* Interactive 3D Mouse-Tracked Stage */}
      <motion.div
        animate={{
          rotateY: offset.x * 0.9,
          rotateX: -offset.y * 0.9,
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72"
      >
        {variant === 'services' && <Services3DAbstract />}
        {variant === 'work' && <Work3DAbstract />}
        {variant === 'process' && <Process3DAbstract />}
        {variant === 'about' && <About3DAbstract />}
        {variant === 'contact' && <Contact3DAbstract />}
      </motion.div>
    </motion.div>
  );
}

/** Interactive 3D Dot-Matrix Earth with Cursor Scatter & Spring Reassembly */
function Services3DAbstract() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 360;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 124;
    const tilt = (21 * Math.PI) / 180;

    // 1. Build offscreen 360x180 equirectangular land mask from real continent polygons
    const continentsDeg = [
      // North America
      [
        [-168, 65], [-140, 70], [-95, 70], [-78, 62], [-64, 46], [-74, 40],
        [-81, 25], [-90, 29], [-97, 26], [-96, 19], [-84, 10], [-78, 9],
        [-88, 14], [-105, 20], [-112, 30], [-122, 37], [-125, 49], [-140, 59], [-162, 55],
      ],
      // Greenland
      [[-52, 60], [-42, 60], [-22, 70], [-20, 81], [-45, 83], [-68, 76], [-55, 68]],
      // South America
      [
        [-78, 9], [-72, 12], [-60, 8], [-50, 1], [-35, -6], [-38, -14],
        [-40, -22], [-53, -33], [-65, -43], [-68, -54], [-74, -52], [-73, -38],
        [-71, -18], [-81, -5], [-79, 2],
      ],
      // Africa
      [
        [-17, 15], [-13, 28], [-6, 36], [10, 37], [25, 32], [33, 31],
        [43, 12], [51, 12], [41, -2], [40, -15], [33, -26], [20, -35],
        [15, -26], [12, -12], [9, 4], [2, 6], [-8, 5], [-16, 11],
      ],
      // Europe
      [
        [-9, 37], [-9, 43], [-2, 44], [-5, 49], [2, 51], [8, 54],
        [5, 61], [18, 69], [30, 70], [42, 66], [40, 55], [32, 46],
        [28, 41], [22, 38], [16, 38], [12, 44], [5, 43], [-4, 36],
      ],
      // Asia + India + SE Asia
      [
        [30, 41], [42, 42], [52, 40], [60, 52], [75, 66], [105, 74],
        [140, 72], [170, 66], [162, 54], [142, 50], [132, 42], [122, 38],
        [121, 31], [114, 22], [108, 16], [104, 2], [98, 14], [90, 22],
        [80, 13], [77, 8], [72, 20], [67, 25], [56, 26], [48, 30], [36, 34],
      ],
      // Japan
      [[130, 32], [136, 35], [141, 41], [145, 44], [141, 37], [134, 33]],
      // Australia
      [
        [114, -22], [122, -17], [131, -12], [136, -15], [142, -11], [146, -18],
        [153, -27], [150, -37], [140, -38], [131, -32], [115, -34], [113, -26],
      ],
    ];

    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = 360;
    maskCanvas.height = 180;
    const mCtx = maskCanvas.getContext('2d');
    if (mCtx) {
      mCtx.fillStyle = '#000';
      mCtx.fillRect(0, 0, 360, 180);
      mCtx.fillStyle = '#fff';
      continentsDeg.forEach((poly) => {
        mCtx.beginPath();
        poly.forEach(([lon, lat], idx) => {
          const px = lon + 180;
          const py = 90 - lat;
          if (idx === 0) mCtx.moveTo(px, py);
          else mCtx.lineTo(px, py);
        });
        mCtx.closePath();
        mCtx.fill();
      });
    }
    const maskData = mCtx ? mCtx.getImageData(0, 0, 360, 180).data : null;

    // 2. Generate Fibonacci-sphere particles (dense 4200-dot 3D Earth)
    const totalPoints = 4200;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const particles = [];

    for (let i = 0; i < totalPoints; i += 1) {
      const y = 1 - (i / (totalPoints - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;

      const lat = Math.asin(y);
      const lon = Math.atan2(x, z);
      const lonDeg = ((lon * 180) / Math.PI + 360 + 180) % 360;
      const latDeg = (lat * 180) / Math.PI;
      const mx = Math.min(359, Math.max(0, Math.floor(lonDeg)));
      const my = Math.min(179, Math.max(0, Math.floor(90 - latDeg)));
      const isLand = maskData ? maskData[(my * 360 + mx) * 4] > 128 : false;

      particles.push({
        lat,
        lon,
        isLand,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
      });
    }

    // Worldwide lead points
    const leadHubs = [
      { lat: 28.6, lon: 77.2 },
      { lat: 51.5, lon: -0.1 },
      { lat: 40.7, lon: -74.0 },
      { lat: 37.7, lon: -122.4 },
      { lat: 25.2, lon: 55.3 },
      { lat: 1.35, lon: 103.8 },
      { lat: -33.8, lon: 151.2 },
      { lat: -23.5, lon: -46.6 },
    ].map((h) => ({
      lat: (h.lat * Math.PI) / 180,
      lon: (h.lon * Math.PI) / 180,
    }));

    const project = (lat, lon, rotY) => {
      const x0 = Math.cos(lat) * Math.sin(lon + rotY);
      const y0 = Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(lon + rotY);

      const y1 = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z1 = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

      return {
        x: cx + x0 * radius,
        y: cy - y1 * radius,
        z: z1,
      };
    };

    // Pointer state for cursor-direction scatter
    const pointer = {
      active: false,
      x: cx,
      y: cy,
      vx: 0,
      vy: 0,
      lastMoveTime: 0,
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * size;
      const ny = ((e.clientY - rect.top) / rect.height) * size;
      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
      pointer.lastMoveTime = performance.now();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    let angle = -0.8;
    let rafId = 0;

    const render = (time) => {
      ctx.clearRect(0, 0, size, size);

      // Decay pointer velocity when cursor stops moving so particles immediately reassemble
      const isMoving = pointer.active && time - pointer.lastMoveTime < 90;
      if (!isMoving) {
        pointer.vx *= 0.8;
        pointer.vy *= 0.8;
      }

      // Glowing atmospheric edge shadow around the dot-sphere rim
      const rimAura = ctx.createRadialGradient(cx, cy, radius * 0.76, cx, cy, radius * 1.26);
      rimAura.addColorStop(0, 'rgba(200, 255, 0, 0)');
      rimAura.addColorStop(0.42, 'rgba(24, 90, 56, 0.14)');
      rimAura.addColorStop(0.58, 'rgba(200, 255, 0, 0.36)');
      rimAura.addColorStop(0.74, 'rgba(24, 90, 56, 0.16)');
      rimAura.addColorStop(1, 'rgba(11, 25, 18, 0)');
      ctx.fillStyle = rimAura;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.26, 0, Math.PI * 2);
      ctx.fill();

      // Subtle glowing rim shadow ring right on the sphere edge
      ctx.save();
      ctx.shadowColor = 'rgba(200, 255, 0, 0.85)';
      ctx.shadowBlur = 22;
      ctx.strokeStyle = 'rgba(24, 90, 56, 0.38)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 1, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Update & render 3D dot-matrix Earth particles (ocean + continents)
      const repelRadius = 78;
      for (let i = 0; i < particles.length; i += 1) {
        const pt = particles[i];
        const p = project(pt.lat, pt.lon, angle);

        // Apply cursor-direction scatter impulse when cursor is moving over particles
        if (isMoving && p.z > -0.25) {
          const curX = p.x + pt.ox;
          const curY = p.y + pt.oy;
          const dx = curX - pointer.x;
          const dy = curY - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < repelRadius && dist > 0.1) {
            const strength = (1 - dist / repelRadius) * 1.5;
            pt.vx += pointer.vx * 0.38 * strength + (dx / dist) * 2.5 * strength;
            pt.vy += pointer.vy * 0.38 * strength + (dy / dist) * 2.5 * strength;
          }
        }

        // Spring-damper physics back to exact Earth shape
        pt.vx += -pt.ox * 0.085;
        pt.vy += -pt.oy * 0.085;
        pt.vx *= 0.82;
        pt.vy *= 0.82;
        pt.ox += pt.vx;
        pt.oy += pt.vy;

        const depth = (p.z + 1) / 2; // 0 (back) -> 1 (front)
        const drawX = p.x + pt.ox;
        const drawY = p.y + pt.oy;

        if (p.z < -0.15) {
          // Subtle green back-hemisphere dots for 3D depth
          ctx.fillStyle = pt.isLand
            ? 'rgba(24, 90, 56, 0.26)'
            : 'rgba(17, 66, 41, 0.16)';
          ctx.beginPath();
          ctx.arc(drawX, drawY, 0.65, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        if (pt.isLand) {
          const dotSize = 1.05 + depth * 0.85;
          ctx.fillStyle =
            depth > 0.72
              ? `rgba(24, 90, 56, ${0.85 + depth * 0.15})`
              : `rgba(11, 25, 18, ${0.7 + depth * 0.25})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, dotSize, 0, Math.PI * 2);
          ctx.fill();

          if (depth > 0.76) {
            ctx.fillStyle = 'rgba(200, 255, 0, 0.75)';
            ctx.beginPath();
            ctx.arc(drawX, drawY, dotSize * 0.5, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Rich emerald-green tiny ocean dots forming the sphere
          const oceanSize = 0.6 + depth * 0.45;
          ctx.fillStyle = `rgba(24, 90, 56, ${0.38 + depth * 0.42})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, oceanSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Worldwide lead points & pulsing beacons
      const pulse = (time * 0.0022) % 1;
      leadHubs.forEach((h, idx) => {
        const p = project(h.lat, h.lon, angle);
        if (p.z <= 0.1) return;

        const dx = (p.x - cx) / radius;
        const dy = (p.y - cy) / radius;
        const tipX = p.x + dx * 12;
        const tipY = p.y + dy * 12;

        ctx.strokeStyle = 'rgba(200, 255, 0, 0.85)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();

        const localPulse = (pulse + idx * 0.14) % 1;
        ctx.strokeStyle = `rgba(200, 255, 0, ${(1 - localPulse) * 0.75})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(tipX, tipY, 2.5 + localPulse * 8, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.shadowColor = '#C8FF00';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#C8FF00';
        ctx.beginPath();
        ctx.arc(tipX, tipY, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (!reducedMotion) {
        angle += 0.0038;
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D dot-matrix Earth globe"
        className="h-72 w-72 cursor-crosshair sm:h-88 sm:w-88"
      />
    </div>
  );
}

/** 3D Stacked Isometric Glass Planes for Work */
function Work3DAbstract() {
  const layers = [
    { z: -45, border: 'border-[#185A38]/40', bg: 'bg-[#0B1912]/70', delay: 0 },
    { z: 0, border: 'border-[#C8FF00]/45', bg: 'bg-[#12271C]/75', delay: 0.3 },
    { z: 45, border: 'border-[#C8FF00]/80', bg: 'bg-[#185A38]/45', delay: 0.6 },
  ];

  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      style={{ transformStyle: 'preserve-3d', transform: 'rotateX(52deg) rotateZ(-36deg)' }}
    >
      {layers.map((layer, idx) => (
        <motion.div
          key={idx}
          animate={{
            translateZ: [layer.z - 8, layer.z + 10, layer.z - 8],
          }}
          transition={{
            duration: 4.5,
            delay: layer.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute h-40 w-40 rounded-3xl border-2 ${layer.border} ${layer.bg} backdrop-blur-md shadow-[0_20px_45px_rgba(11,25,18,0.28)] sm:h-44 sm:w-44`}
        >
          {idx === 2 && (
            <div className="flex h-full w-full items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="h-14 w-14 rounded-2xl border-2 border-[#C8FF00] bg-[#C8FF00]/20 shadow-[0_0_24px_rgba(200,255,0,0.4)]"
              />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/** 3D Orbital Helix & Connected Energy Nodes for Process */
function Process3DAbstract() {
  const rings = [
    { size: 'h-56 w-56', rx: 68, ry: 22, dur: 10, dir: 1, color: 'border-[#0B1912]/40' },
    { size: 'h-48 w-48', rx: 68, ry: -32, dur: 14, dir: -1, color: 'border-[#185A38]/70' },
    { size: 'h-40 w-40', rx: 68, ry: 55, dur: 8, dir: 1, color: 'border-[#C8FF00]' },
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      {/* Central dark sphere */}
      <motion.div
        animate={{ scale: [0.94, 1.06, 0.94] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative h-16 w-16 rounded-full bg-gradient-to-br from-[#185A38] via-[#0B1912] to-[#0B1912] shadow-[0_0_40px_rgba(200,255,0,0.45)] ring-2 ring-[#C8FF00]/70"
      >
        <span className="absolute right-3 top-3 h-3 w-3 rounded-full bg-[#C8FF00] blur-[1px]" />
      </motion.div>

      {/* 3D Orbiting Rings with Satellites */}
      {rings.map((ring, i) => (
        <motion.div
          key={i}
          animate={{ rotateZ: 360 * ring.dir }}
          transition={{ duration: ring.dur, repeat: Infinity, ease: 'linear' }}
          style={{
            transform: `rotateX(${ring.rx}deg) rotateY(${ring.ry}deg)`,
            transformStyle: 'preserve-3d',
          }}
          className={`absolute ${ring.size} rounded-full border-2 ${ring.color}`}
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#C8FF00] shadow-[0_0_12px_#C8FF00]" />
        </motion.div>
      ))}
    </div>
  );
}

/** 3D Counter-Rotating Gyroscopic Studio Core for About */
function About3DAbstract() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      <motion.div
        animate={{ rotateX: [0, 360], rotateY: [0, 180] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        style={{ transformStyle: 'preserve-3d' }}
        className="absolute h-56 w-56 rounded-full border-2 border-[#0B1912]/35"
      />
      <motion.div
        animate={{ rotateY: [0, 360], rotateZ: [0, 180] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{ transformStyle: 'preserve-3d' }}
        className="absolute h-44 w-44 rounded-full border-2 border-[#185A38]/75"
      />
      <motion.div
        animate={{ rotateX: [45, 405], rotateZ: [0, -360] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        style={{ transformStyle: 'preserve-3d' }}
        className="absolute h-32 w-32 rounded-full border-2 border-[#C8FF00] shadow-[0_0_24px_rgba(200,255,0,0.3)]"
      />

      {/* Glowing Core Diamond */}
      <motion.div
        animate={{ rotate: [0, 90, 180, 270, 360], scale: [0.9, 1.08, 0.9] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="h-12 w-12 rounded-xl bg-[#0B1912] ring-2 ring-[#C8FF00] shadow-[0_0_30px_rgba(200,255,0,0.5)]"
      />
    </div>
  );
}

/** 3D Concentric Signal Wave Rings for Contact */
function Contact3DAbstract() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      style={{ transformStyle: 'preserve-3d', transform: 'rotateX(58deg)' }}
    >
      {[0, 1, 2, 3].map((ring) => (
        <motion.div
          key={ring}
          initial={{ scale: 0.35, opacity: 0.9 }}
          animate={{ scale: 1.35, opacity: 0 }}
          transition={{
            duration: 3.2,
            delay: ring * 0.8,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          className="absolute h-52 w-52 rounded-full border-2 border-[#C8FF00] shadow-[0_0_20px_rgba(200,255,0,0.35)]"
        />
      ))}

      {/* Central Floating Beacon */}
      <motion.div
        animate={{ translateZ: [12, 36, 12] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0B1912] ring-2 ring-[#C8FF00] shadow-[0_20px_40px_rgba(11,25,18,0.45)]"
      >
        <span className="h-4 w-4 rounded-full bg-[#C8FF00] shadow-[0_0_16px_#C8FF00]" />
      </motion.div>
    </div>
  );
}
