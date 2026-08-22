import React, { useEffect, useRef } from 'react';

/**
 * High-performance Canvas Particle System
 * Renders ambient stadium dust motes, celebratory fireworks, and sparks.
 */
export default function ParticleCanvas({ triggerFireworks = false, triggerSparks = false, reducedMotion = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particles array
    const particles = [];
    const colors = ['#F7B72F', '#10B981', '#38BDF8', '#F43F5E', '#FFFFFF'];

    // Spawn initial ambient particles
    for (let i = 0; i < 24; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.5 - 0.1,
        radius: Math.random() * 2 + 1,
        color: 'rgba(247, 183, 47, ' + (Math.random() * 0.3 + 0.1) + ')',
        alpha: Math.random() * 0.5 + 0.2,
        life: 1,
        decay: 0,
      });
    }

    // Explode celebratory particles
    const createExplosion = (x, y, count = 60) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 3 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          life: 1,
          decay: Math.random() * 0.02 + 0.015,
          gravity: 0.12,
        });
      }
    };

    if (triggerFireworks) {
      createExplosion(width * 0.25, height * 0.3, 45);
      createExplosion(width * 0.75, height * 0.3, 45);
      createExplosion(width * 0.5, height * 0.2, 60);
    }

    if (triggerSparks) {
      createExplosion(width * 0.8, height * 0.65, 30);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.gravity) {
          p.vy += p.gravity;
        }

        if (p.decay > 0) {
          p.life -= p.decay;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
        } else {
          // Ambient loop
          if (p.y < 0) p.y = height;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
        }

        ctx.save();
        ctx.globalAlpha = p.decay > 0 ? p.life : p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [triggerFireworks, triggerSparks, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
    />
  );
}
