import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  glowColor: string;
  pulseSpeed: number;
  pulseFactor: number;
  type: 'molecule' | 'star' | 'dust' | 'comet';
}

const COLORS = [
  { fill: '#10B981', glow: 'rgba(16, 185, 129, 0.7)' },
  { fill: '#06B6D4', glow: 'rgba(6, 182, 212, 0.7)' },
  { fill: '#8B5CF6', glow: 'rgba(139, 92, 246, 0.7)' },
  { fill: '#EC4899', glow: 'rgba(236, 72, 153, 0.7)' },
  { fill: '#F59E0B', glow: 'rgba(245, 158, 11, 0.7)' },
  { fill: '#3B82F6', glow: 'rgba(59, 130, 246, 0.7)' },
];

export const SpaceMoleculeCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const particleCount = Math.min(125, Math.max(32, Math.floor((width * height) / 9000)));
    const particles: Particle[] = Array.from({ length: particleCount }, () => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const typeRoll = Math.random();
      const type: Particle['type'] = typeRoll > 0.48 ? 'molecule' : typeRoll > 0.2 ? 'star' : typeRoll > 0.04 ? 'dust' : 'comet';
      const isComet = type === 'comet';

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: isComet ? 1.1 + Math.random() * 1.4 : (Math.random() - 0.5) * 0.42,
        vy: isComet ? (Math.random() - 0.5) * 0.45 : (Math.random() - 0.5) * 0.42,
        radius: type === 'molecule' ? Math.random() * 3 + 2 : type === 'star' ? Math.random() * 1.8 + 0.7 : type === 'comet' ? 1.5 + Math.random() : Math.random() * 1.2 + 0.4,
        color: color.fill,
        glowColor: color.glow,
        pulseSpeed: Math.random() * 0.035 + 0.012,
        pulseFactor: Math.random() * Math.PI * 2,
        type,
      };
    });

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Move particles first so the network follows their live positions.
      particles.forEach((particle) => {
        if (!prefersReducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.pulseFactor += particle.pulseSpeed;
        }

        if (particle.type === 'comet') {
          if (particle.x > width + 60 || particle.y < -60 || particle.y > height + 60) {
            particle.x = -30;
            particle.y = Math.random() * height;
          }
        } else {
          if (particle.x < -20) particle.x = width + 20;
          if (particle.x > width + 20) particle.x = -20;
          if (particle.y < -20) particle.y = height + 20;
          if (particle.y > height + 20) particle.y = -20;
        }
      });

      // Draw a shifting, softly glowing network between nearby molecule nodes.
      for (let i = 0; i < particles.length; i++) {
        const first = particles[i];
        if (first.type !== 'molecule') continue;
        for (let j = i + 1; j < particles.length; j++) {
          const second = particles[j];
          if (second.type !== 'molecule') continue;
          const dx = first.x - second.x;
          const dy = first.y - second.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const maxDistance = 145;
          if (distance >= maxDistance) continue;

          const gradient = ctx.createLinearGradient(first.x, first.y, second.x, second.y);
          gradient.addColorStop(0, first.color);
          gradient.addColorStop(1, second.color);
          ctx.beginPath();
          ctx.moveTo(first.x, first.y);
          ctx.lineTo(second.x, second.y);
          ctx.strokeStyle = gradient;
          ctx.globalAlpha = (1 - distance / maxDistance) * 0.3;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      particles.forEach((particle, index) => {
        const pulse = particle.radius + Math.sin(particle.pulseFactor) * 0.7;

        if (particle.type === 'comet') {
          const tail = ctx.createLinearGradient(
            particle.x - particle.vx * 14, particle.y - particle.vy * 14,
            particle.x, particle.y,
          );
          tail.addColorStop(0, 'rgba(255,255,255,0)');
          tail.addColorStop(1, particle.color);
          ctx.beginPath();
          ctx.moveTo(particle.x - particle.vx * 14, particle.y - particle.vy * 14);
          ctx.lineTo(particle.x, particle.y);
          ctx.strokeStyle = tail;
          ctx.lineWidth = particle.radius * 1.5;
          ctx.globalAlpha = 0.75;
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.radius + 0.6, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.shadowColor = particle.glowColor;
          ctx.shadowBlur = 12;
          ctx.fill();
          ctx.shadowBlur = 0;
          return;
        }

        if (particle.type === 'molecule') {
          ctx.save();
          ctx.shadowColor = particle.glowColor;
          ctx.shadowBlur = 12;

          if (index % 3 === 0) {
            const orbitRadius = pulse * 3.2;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, orbitRadius, 0, Math.PI * 2);
            ctx.strokeStyle = particle.color;
            ctx.globalAlpha = 0.25;
            ctx.setLineDash([3, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.globalAlpha = 1;

            const angle = time * 1.5 + index;
            ctx.beginPath();
            ctx.arc(particle.x + Math.cos(angle) * orbitRadius, particle.y + Math.sin(angle) * orbitRadius, 1.6, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(particle.x, particle.y, Math.max(1, pulse), 0, Math.PI * 2);
          ctx.fillStyle = particle.color;
          ctx.fill();
          ctx.restore();
        } else if (particle.type === 'star') {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = Math.max(0.12, 0.45 + Math.sin(particle.pulseFactor * 2) * 0.4);
          ctx.fill();
          ctx.globalAlpha = 1;
        } else {
          // Tiny dust motes softly brighten and fade as they drift.
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          ctx.fillStyle = particle.color;
          ctx.globalAlpha = 0.18 + (Math.sin(particle.pulseFactor) + 1) * 0.12;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });

      if (!prefersReducedMotion) animationFrameId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener('resize', handleResize);
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
      style={{ background: 'transparent' }}
    />
  );
};
