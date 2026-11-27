/**
 * TRIARC - Background FX
 * Canvas particle ember simulation with glowing orbs, scroll parallax & mouse illumination
 */
(() => {
  const canvas = document.getElementById('bg-fx');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isReducedMotion = motionQuery.matches;
  motionQuery.addEventListener('change', e => {
    isReducedMotion = e.matches;
    if (isReducedMotion) {
      stop();
      drawStatic();
    } else {
      start();
    }
  });

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let orbs = [];
  let animId = null;
  let isRunning = false;

  // Scroll tracking for parallax shift
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    scrollVelocity = (currentScrollY - lastScrollY) * 0.12;
    lastScrollY = currentScrollY;
  }, { passive: true });

  // Mouse tracking with easing (desktop only)
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const mouse = {
    x: -9999,
    y: -9999,
    targetX: -9999,
    targetY: -9999,
    radius: 380,
    active: false
  };

  if (!isTouch) {
    window.addEventListener('mousemove', e => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouse.active = false;
    });
  }

  // Color palette: deep red, ember orange, fire orange, ruby
  const emberColors = [
    { r: 179, g: 18, b: 42 },   // #b3122a (theme red-hi)
    { r: 255, g: 77, b: 46 },   // #ff4d2e (flame orange)
    { r: 230, g: 57, b: 70 },   // #e63946 (crimson)
    { r: 255, g: 123, b: 0 },   // #ff7b00 (amber ember)
    { r: 139, g: 13, b: 26 }    // #8B0D1A (theme red)
  ];

  class Particle {
    constructor(isInit = false) {
      this.reset(isInit);
    }

    reset(isInit = false) {
      this.x = Math.random() * width;
      this.y = isInit ? Math.random() * height : height + Math.random() * 25;
      this.isLarge = Math.random() < 0.12; // A few are larger, blurred and glowing
      this.radius = this.isLarge
        ? (Math.random() * 2.8 + 3.2)   // 3.2px - 6px
        : (Math.random() * 1.8 + 0.9);  // 0.9px - 2.7px

      this.speedY = (Math.random() * 0.42 + 0.28) * (this.isLarge ? 0.75 : 1);
      this.wobbleSpeed = Math.random() * 0.025 + 0.015;
      this.wobbleAngle = Math.random() * Math.PI * 2;
      this.wobbleAmp = Math.random() * 0.6 + 0.25;

      this.color = emberColors[Math.floor(Math.random() * emberColors.length)];
      this.maxAlpha = this.isLarge ? (Math.random() * 0.35 + 0.25) : (Math.random() * 0.55 + 0.35);
      this.life = isInit ? Math.random() : 0;
      this.lifeSpeed = Math.random() * 0.003 + 0.0018;
    }

    update() {
      this.life += this.lifeSpeed;
      if (this.life >= 1) {
        this.reset();
        return;
      }

      this.wobbleAngle += this.wobbleSpeed;
      this.x += Math.sin(this.wobbleAngle) * this.wobbleAmp;

      // Parallax shift from scroll
      this.y -= (this.speedY + scrollVelocity * (this.isLarge ? 0.25 : 0.15));

      if (this.y < -30 || this.x < -30 || this.x > width + 30) {
        this.reset();
      }
    }

    draw(ctx) {
      const alpha = Math.sin(this.life * Math.PI) * this.maxAlpha;
      if (alpha <= 0.001) return;

      const { r, g, b } = this.color;
      if (this.isLarge) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 2.5, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 2.5);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha * 0.95})`);
        grad.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${alpha * 0.4})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fill();
      }
    }
  }

  // 3-4 Big soft red radial-gradient orbs that drift slowly across the page
  class Orb {
    constructor(index) {
      this.index = index;
      this.radius = Math.min(width, height) * (0.38 + Math.random() * 0.24);
      this.x = (width / 4) * (index + 0.5) + (Math.random() - 0.5) * 100;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.28;
      this.vy = (Math.random() - 0.5) * 0.24;
      this.baseAlpha = 0.085 + Math.random() * 0.06;
      this.pulseSpeed = 0.006 + Math.random() * 0.008;
      this.pulsePhase = Math.random() * Math.PI * 2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.pulsePhase += this.pulseSpeed;

      // Soft bounce within generous margins
      const margin = this.radius * 0.3;
      if (this.x < -margin) { this.x = -margin; this.vx = Math.abs(this.vx); }
      if (this.x > width + margin) { this.x = width + margin; this.vx = -Math.abs(this.vx); }
      if (this.y < -margin) { this.y = -margin; this.vy = Math.abs(this.vy); }
      if (this.y > height + margin) { this.y = height + margin; this.vy = -Math.abs(this.vy); }
    }

    draw(ctx) {
      const currentAlpha = this.baseAlpha * (1 + 0.28 * Math.sin(this.pulsePhase));
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
      grad.addColorStop(0, `rgba(179, 18, 42, ${currentAlpha})`);
      grad.addColorStop(0.4, `rgba(139, 13, 26, ${currentAlpha * 0.5})`);
      grad.addColorStop(1, 'rgba(11, 11, 11, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = width < 768;
    const count = isMobile ? 30 : 75; // 25-35 on mobile, 60-90 on desktop

    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(true));
    }

    orbs = [];
    const orbCount = isMobile ? 3 : 4;
    for (let i = 0; i < orbCount; i++) {
      orbs.push(new Orb(i));
    }
  }

  function drawMouseGlow() {
    if (!mouse.active || mouse.x < -500) return;
    const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, mouse.radius);
    grad.addColorStop(0, 'rgba(179, 18, 42, 0.12)');
    grad.addColorStop(0.5, 'rgba(139, 13, 26, 0.04)');
    grad.addColorStop(1, 'rgba(11, 11, 11, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function render() {
    if (!isRunning) return;

    // Decay scroll parallax velocity
    scrollVelocity *= 0.92;

    // Mouse easing
    if (mouse.active) {
      if (mouse.x < -500) {
        mouse.x = mouse.targetX;
        mouse.y = mouse.targetY;
      } else {
        mouse.x += (mouse.targetX - mouse.x) * 0.055;
        mouse.y += (mouse.targetY - mouse.y) * 0.055;
      }
    }

    ctx.fillStyle = '#0B0B0B';
    ctx.fillRect(0, 0, width, height);

    // 1. Soft drifting orbs
    for (let i = 0; i < orbs.length; i++) {
      orbs[i].update();
      orbs[i].draw(ctx);
    }

    // 2. Mouse glow
    drawMouseGlow();

    // 3. Floating embers
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw(ctx);
    }

    animId = requestAnimationFrame(render);
  }

  function drawStatic() {
    ctx.fillStyle = '#0B0B0B';
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < orbs.length; i++) {
      orbs[i].draw(ctx);
    }
  }

  function start() {
    if (isReducedMotion) {
      drawStatic();
      return;
    }
    if (!isRunning) {
      isRunning = true;
      animId = requestAnimationFrame(render);
    }
  }

  function stop() {
    isRunning = false;
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  // Pause when document is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else {
      lastScrollY = window.scrollY;
      scrollVelocity = 0;
      start();
    }
  });

  // Handle resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resize();
      if (isReducedMotion) {
        drawStatic();
      }
    }, 150);
  }, { passive: true });

  resize();
  start();
})();
