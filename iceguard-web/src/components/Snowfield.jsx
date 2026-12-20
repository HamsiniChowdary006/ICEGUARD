import React, { useEffect, useRef } from 'react';

const COLORS = [
  [37, 99, 235],
  [59, 130, 246],
  [96, 165, 250],
  [29, 78, 216],
  [125, 180, 255],
];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/** Soft round sprite drawn once per colour, then stamped with drawImage. */
function makeDotSprite(rgb, soft) {
  const size = 64;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  const [r, g, b] = rgb;
  if (soft) {
    gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.9)`);
    gradient.addColorStop(0.32, `rgba(${r}, ${g}, ${b}, 0.55)`);
    gradient.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, 0.16)`);
    gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  } else {
    gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
    gradient.addColorStop(0.58, `rgba(${r}, ${g}, ${b}, 0.92)`);
    gradient.addColorStop(0.84, `rgba(${r}, ${g}, ${b}, 0.55)`);
    gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

/**
 * Fixed, full-viewport blue snowfall.
 * Uses pre-rendered sprites and time-based movement so it stays smooth at
 * 60 fps, with a single still frame for visitors who prefer reduced motion.
 */
export default function Snowfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const dotSprites = COLORS.map((rgb) => makeDotSprite(rgb, false));
    const glowSprites = COLORS.map((rgb) => makeDotSprite(rgb, true));

    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrame = 0;
    let resizeFrame = 0;
    let lastTime = 0;

    const makeParticle = (randomY) => {
      const roll = Math.random();
      const layer = roll < 0.6 ? 'far' : roll < 0.88 ? 'mid' : 'near';
      const colorIndex = Math.floor(Math.random() * COLORS.length);
      const crystal = layer !== 'near' && Math.random() < 0.15;

      let radius;
      let speed;
      let alpha;

      if (layer === 'near') {
        radius = 3 + Math.random() * 2.6;
        speed = 68 + Math.random() * 32;
        alpha = 0.2 + Math.random() * 0.16;
      } else if (layer === 'mid') {
        radius = 1.5 + Math.random() * 1.25;
        speed = 46 + Math.random() * 28;
        alpha = 0.34 + Math.random() * 0.22;
      } else {
        radius = 0.75 + Math.random() * 0.8;
        speed = 28 + Math.random() * 24;
        alpha = 0.38 + Math.random() * 0.26;
      }

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -18,
        radius,
        speed,
        alpha,
        drift: -6 + Math.random() * 18 + (layer === 'near' ? 4 : 0),
        sway: 7 + Math.random() * 15,
        swaySpeed: 0.5 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        colorIndex,
        layer,
        crystal,
      };
    };

    const drawCrystal = (particle) => {
      const arm = particle.radius * 2.15;
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.phase * 0.25);
      ctx.strokeStyle = `rgb(${COLORS[particle.colorIndex].join(', ')})`;
      ctx.globalAlpha = Math.min(particle.alpha * 1.35, 0.9);
      ctx.lineWidth = Math.max(1, particle.radius * 0.55);
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i += 1) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-arm, 0);
        ctx.lineTo(arm, 0);
        ctx.moveTo(arm * 0.56, 0);
        ctx.lineTo(arm * 0.3, -arm * 0.36);
        ctx.moveTo(arm * 0.56, 0);
        ctx.lineTo(arm * 0.3, arm * 0.36);
        ctx.moveTo(-arm * 0.56, 0);
        ctx.lineTo(-arm * 0.3, -arm * 0.36);
        ctx.moveTo(-arm * 0.56, 0);
        ctx.lineTo(-arm * 0.3, arm * 0.36);
        ctx.stroke();
      }
      ctx.restore();
    };

    const step = (delta) => {
      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        particle.y += particle.speed * delta;
        particle.phase += particle.swaySpeed * delta;
        particle.x += (particle.drift + Math.sin(particle.phase) * particle.sway) * delta;

        if (particle.y > height + 24) {
          particles[i] = makeParticle(false);
        } else if (particle.x < -32) {
          particle.x += width + 64;
        } else if (particle.x > width + 32) {
          particle.x -= width + 64;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];

        if (particle.crystal) {
          drawCrystal(particle);
          continue;
        }

        const soft = particle.layer === 'near';
        const sprite = soft ? glowSprites[particle.colorIndex] : dotSprites[particle.colorIndex];
        const size = particle.radius * (soft ? 6 : 3.4);

        ctx.globalAlpha = particle.alpha;
        ctx.drawImage(sprite, particle.x - size / 2, particle.y - size / 2, size, size);
      }

      ctx.globalAlpha = 1;
    };

    const frame = (time) => {
      if (!lastTime) lastTime = time;
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      step(delta);
      draw();
      animationFrame = window.requestAnimationFrame(frame);
    };

    const start = () => {
      window.cancelAnimationFrame(animationFrame);
      lastTime = 0;
      if (motionQuery.matches) {
        draw();
      } else {
        animationFrame = window.requestAnimationFrame(frame);
      }
    };

    const build = () => {
      // 1.5x is plenty for soft particles and keeps the fill-rate low on HiDPI screens.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(clamp((width * height) / 10000, 48, 160));
      particles = Array.from({ length: count }, () => makeParticle(true));
      start();
    };

    const onResize = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(build);
    };

    build();
    window.addEventListener('resize', onResize, { passive: true });
    motionQuery.addEventListener('change', start);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener('resize', onResize);
      motionQuery.removeEventListener('change', start);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfield" aria-hidden="true" />;
}
