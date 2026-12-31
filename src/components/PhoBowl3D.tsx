import React, { useEffect, useRef, useState } from 'react';
import { PHOTOS } from '../data/photos';

interface PhoBowl3DProps {
  className?: string;
}

interface SteamWisp {
  xNorm: number;
  phase: number;
  speed: number;
  baseRadius: number;
  drift: number;
  opacity: number;
}

const PRIMARY_HERO_PHOTO = '/images/pho-pasteur.jpg';
const FALLBACK_HERO_PHOTO = PHOTOS.soupeBunBoHue;

export const PhoBowl3D: React.FC<PhoBowl3DProps> = ({ className = '' }) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const steamCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [imgSrc, setImgSrc] = useState<string>(PRIMARY_HERO_PHOTO);

  const handleImageError = () => {
    if (imgSrc !== FALLBACK_HERO_PHOTO) {
      setImgSrc(FALLBACK_HERO_PHOTO);
    }
  };

  useEffect(() => {
    const stage = stageRef.current;
    const tiltEl = tiltRef.current;
    const sheenEl = sheenRef.current;
    const shadowEl = shadowRef.current;
    const canvas = steamCanvasRef.current;
    if (!stage || !tiltEl || !canvas) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Pre-render a single soft radial steam puff onto an offscreen canvas (zero per-frame gradient allocations)
    const puffCanvas = document.createElement('canvas');
    puffCanvas.width = 160;
    puffCanvas.height = 160;
    const puffCtx = puffCanvas.getContext('2d');
    if (puffCtx) {
      const grad = puffCtx.createRadialGradient(80, 80, 4, 80, 80, 76);
      grad.addColorStop(0, 'rgba(248, 240, 230, 0.36)');
      grad.addColorStop(0.45, 'rgba(244, 232, 220, 0.16)');
      grad.addColorStop(0.78, 'rgba(235, 220, 208, 0.05)');
      grad.addColorStop(1, 'rgba(235, 220, 208, 0)');
      puffCtx.fillStyle = grad;
      puffCtx.beginPath();
      puffCtx.arc(80, 80, 76, 0, Math.PI * 2);
      puffCtx.fill();
    }

    const wisps: SteamWisp[] = [
      { xNorm: 0.42, phase: 0.0, speed: 0.15, baseRadius: 42, drift: 18, opacity: 0.65 },
      { xNorm: 0.50, phase: 0.14, speed: 0.17, baseRadius: 50, drift: 22, opacity: 0.78 },
      { xNorm: 0.58, phase: 0.28, speed: 0.14, baseRadius: 44, drift: 16, opacity: 0.62 },
      { xNorm: 0.46, phase: 0.43, speed: 0.16, baseRadius: 54, drift: 24, opacity: 0.72 },
      { xNorm: 0.54, phase: 0.58, speed: 0.15, baseRadius: 46, drift: 20, opacity: 0.68 },
      { xNorm: 0.48, phase: 0.72, speed: 0.18, baseRadius: 40, drift: 19, opacity: 0.60 },
      { xNorm: 0.52, phase: 0.86, speed: 0.16, baseRadius: 48, drift: 21, opacity: 0.70 },
    ];

    let canvasW = 460;
    let canvasH = 380;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasW = rect.width;
      canvasH = rect.height;
      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(canvas);

    // Smooth interactive 3D pointer tilt state (damped at 60fps with zero React state churn)
    let targetNx = 0;
    let targetNy = 0;
    let currentNx = 0;
    let currentNy = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || window.innerWidth < 768) return;
      const nx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
      targetNx = nx;
      targetNy = ny;
    };

    const onPointerLeave = () => {
      targetNx = 0;
      targetNy = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Pause animation when Hero scrolls off-screen or tab is hidden
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(stage);

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const drawSteam = (t: number) => {
      ctx.clearRect(0, 0, canvasW, canvasH);
      const startY = canvasH * 0.72;
      const travelY = canvasH * 0.68;

      for (let i = 0; i < wisps.length; i++) {
        const w = wisps[i];
        const progress = (w.phase + (prefersReducedMotion ? 0.35 : t * w.speed)) % 1;
        const y = startY - progress * travelY;
        const sway =
          Math.sin(progress * Math.PI * 2.2 + i * 1.35) * w.drift * (0.45 + progress * 0.85);
        const x = canvasW * w.xNorm + sway;

        const scaleX = (0.7 + progress * 1.15) * (w.baseRadius / 44);
        const scaleY = (0.9 + progress * 1.45) * (w.baseRadius / 44);
        const drawW = 110 * scaleX;
        const drawH = 128 * scaleY;

        // Smooth bell curve alpha fade-in from bowl & fade-out over PHÓ PASTEUR title
        const envelope = Math.sin(progress * Math.PI);
        const alpha = envelope * envelope * w.opacity;

        ctx.globalAlpha = alpha;
        ctx.drawImage(puffCanvas, x - drawW / 2, y - drawH / 2, drawW, drawH);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      if (isVisible && !document.hidden) {
        if (!prefersReducedMotion) {
          elapsed += dt;
        }

        const damp = 1 - Math.exp(-dt * 6.0);
        currentNx += (targetNx - currentNx) * damp;
        currentNy += (targetNy - currentNy) * damp;

        // Subtle continuous floating/breathing motion at rest + responsive 3D perspective tilt
        const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.25) * 6.5;
        const breathScale = prefersReducedMotion ? 1 : 1 + Math.sin(elapsed * 1.25 - 0.6) * 0.012;
        const idleRotY = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.75) * 2.4;
        const idleRotX = prefersReducedMotion ? 0 : Math.cos(elapsed * 0.9) * 1.6;

        const rotY = currentNx * 14 + idleRotY;
        const rotX = -currentNy * 11 + idleRotX;

        tiltEl.style.transform = `perspective(1100px) translate3d(0, ${floatY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${breathScale.toFixed(4)})`;

        // Dynamic crimson & warm gold studio rim sheen shifting opposite to tilt
        if (sheenEl) {
          const sheenX = 50 - currentNx * 34;
          const sheenY = 30 - currentNy * 28;
          sheenEl.style.background = `radial-gradient(circle at ${sheenX.toFixed(1)}% ${sheenY.toFixed(1)}%, rgba(255, 224, 184, 0.22) 0%, rgba(184, 29, 36, 0.18) 38%, rgba(8, 6, 6, 0) 70%)`;
        }

        // Grounded 3D parallax drop shadow reacting smoothly to bowl tilt & float height
        if (shadowEl) {
          const shadowX = -currentNx * 16;
          const shadowScale = 1 - floatY * 0.008;
          shadowEl.style.transform = `translate3d(${shadowX.toFixed(1)}px, 0, 0) scale(${shadowScale.toFixed(3)})`;
        }

        drawSteam(elapsed);
      }

      rafId = requestAnimationFrame(tick);
    };

    // Draw initial steam frame right away so first paint is immediate
    drawSteam(0.2);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      data-testid="pho-bowl-3d"
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      {/* Rising translucent warm steam wisps drifting gently in front of PHÓ PASTEUR */}
      <canvas
        ref={steamCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 z-30 h-[270px] w-[290px] max-w-full -translate-x-1/2 sm:-top-36 sm:h-[420px] sm:w-[460px]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 26%, black 78%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 26%, black 78%, transparent 100%)',
        }}
      />

      {/* Interactive 3D Photorealistic Circular Bowl Stage */}
      <div
        ref={tiltRef}
        className="relative z-20 h-[236px] w-[236px] will-change-transform sm:h-[348px] sm:w-[348px] lg:h-[396px] lg:w-[396px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Soft crimson-amber rim aura hugging the bowl silhouette */}
        <div
          className="pointer-events-none absolute -inset-3 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(184, 29, 36, 0.34) 44%, rgba(200, 155, 75, 0.14) 64%, rgba(8, 6, 6, 0) 76%)',
            filter: 'blur(18px)',
          }}
          aria-hidden="true"
        />

        {/* Frameless circular photograph with soft feathered obsidian vignette */}
        <div
          className="relative h-full w-full overflow-hidden rounded-full shadow-[0_32px_80px_-14px_rgba(0,0,0,0.92)]"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle at 50% 50%, black 66%, rgba(0,0,0,0.82) 84%, transparent 100%)',
            maskImage:
              'radial-gradient(circle at 50% 50%, black 66%, rgba(0,0,0,0.82) 84%, transparent 100%)',
          }}
        >
          <img
            src={imgSrc}
            onError={handleImageError}
            alt="Bol fumant de Phở Pasteur traditionnel"
            className="h-full w-full object-cover [transform:scale(1.28)_translateY(-6%)]"
            draggable={false}
          />

          {/* Soft feathered dark edge vignette so the photo melts organically into the dark studio */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(8, 6, 6, 0) 54%, rgba(8, 6, 6, 0.38) 78%, rgba(8, 6, 6, 0.88) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Dynamic 3D studio specular rim highlight moving with pointer tilt */}
          <div
            ref={sheenRef}
            className="pointer-events-none absolute inset-0 rounded-full mix-blend-screen"
            style={{
              background:
                'radial-gradient(circle at 50% 30%, rgba(255, 224, 184, 0.22) 0%, rgba(184, 29, 36, 0.18) 38%, rgba(8, 6, 6, 0) 70%)',
            }}
            aria-hidden="true"
          />

          {/* Whisper-thin inner crimson/warm-gold studio rim reflection */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              boxShadow:
                'inset 0 1px 22px rgba(244, 236, 225, 0.14), inset 0 -18px 34px rgba(184, 29, 36, 0.26)',
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Grounded 3D Parallax Drop Shadow underneath the floating bowl */}
      <div
        ref={shadowRef}
        className="pointer-events-none absolute -bottom-3 left-1/2 z-10 h-12 w-56 -translate-x-1/2 rounded-full will-change-transform sm:w-76"
        style={{
          background:
            'radial-gradient(ellipse, rgba(0, 0, 0, 0.88) 0%, rgba(184, 29, 36, 0.26) 52%, rgba(0, 0, 0, 0) 100%)',
          filter: 'blur(14px)',
        }}
        aria-hidden="true"
      />
    </div>
  );
};
