import { useEffect, useRef } from 'react';
import { COLOR_SCHEMES } from '../data/siteData';

export default function AnimatedBackground({ pageKey = 'home' }) {
  const canvasRef = useRef(null);
  const scheme = COLOR_SCHEMES[pageKey] || COLOR_SCHEMES.home;

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary', scheme.primary);
    root.style.setProperty('--primary-2', scheme.secondary);
    root.style.setProperty('--accent', scheme.accent);
    root.style.setProperty('--button-bg', scheme.buttonBg);
    root.style.setProperty('--button-text', scheme.buttonText);
    document.body.setAttribute('data-page', pageKey);
  }, [pageKey, scheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: null, y: null, radius: 140 };
    let particles = [];
    let animId = null;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(68, Math.max(20, Math.floor((canvas.width * canvas.height) / 19000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.85,
        vy: (Math.random() - 0.5) * 0.85,
        radius: Math.random() * 2 + 1.1,
        opacity: Math.random() * 0.45 + 0.18,
      }));
    };

    const draw = () => {
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, scheme.bgGradient[0]);
      grad.addColorStop(0.5, scheme.bgGradient[1]);
      grad.addColorStop(1, scheme.bgGradient[2]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;

          if (mouse.x !== null && mouse.y !== null) {
            const mdx = mouse.x - p.x;
            const mdy = mouse.y - p.y;
            const mdist = Math.hypot(mdx, mdy);
            if (mdist < mouse.radius && mdist > 1) {
              p.x += (mdx / mdist) * 0.32;
              p.y += (mdy / mdist) * 0.32;
            }
          }
        }

        ctx.fillStyle = scheme.particleColor;
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 0.4;
      ctx.strokeStyle = scheme.lineColor;
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          if (dx * dx + dy * dy < 150 * 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [scheme]);

  return (
    <canvas
      ref={canvasRef}
      id="animated-bg-canvas"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  );
}
