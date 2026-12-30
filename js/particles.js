/**
 * Lightweight 60fps floating neural/starfield particle background.
 * Respects `prefers-reduced-motion` and pauses when tab is hidden.
 */
(function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;

  const COLORS = [
    "rgba(34, 211, 238, 0.55)", // Cyan
    "rgba(59, 130, 246, 0.5)",  // Blue
    "rgba(139, 92, 246, 0.5)",  // Purple
  ];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(Math.floor((width * height) / 22000), 65);
    particles = Array.from({ length: Math.max(targetCount, 20) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.8,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Subtle neural connection lines on larger screens
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = dx * dx + dy * dy;
        if (dist < 14400) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.12 * (1 - dist / 14400)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    rafId = window.requestAnimationFrame(draw);
  }

  function handleVisibility() {
    if (document.hidden) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (!rafId) {
      rafId = window.requestAnimationFrame(draw);
    }
  }

  resize();
  rafId = window.requestAnimationFrame(draw);

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", handleVisibility);
})();
