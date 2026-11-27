// =============================================================================
// TRIARC - MAIN SCRIPT
// =============================================================================

// Contact emails configuration
// Please check the spelling of the 2nd and 3rd addresses
const CONTACT_EMAILS = [
  {
    type: 'general',
    label: 'GENERAL ENQUIRIES',
    email: 'triarcproduction@gmail.com'
  },
  {
    type: 'business',
    label: 'BUSINESS ENQUIRIES',
    email: 'Infotriarcproduction@gamil.com'
  },
  {
    type: 'support',
    label: 'SUPPORT',
    email: 'supprottriarc@gmail.com'
  }
];

// Contact phone numbers configuration
// Country code +91 (India) is assumed
const CONTACT_PHONES = [
  {
    raw: '9188329651',
    formatted: '+91 91883 29651',
    tel: '+919188329651'
  },
  {
    raw: '8139079222',
    formatted: '+91 81390 79222',
    tel: '+918139079222'
  },
  {
    raw: '9496606973',
    formatted: '+91 94966 06973',
    tel: '+919496606973'
  }
];

// Nav sticky solid background
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav && nav.classList.toggle('solid', scrollY > 40), { passive: true });

// Burger menu for mobile
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
const setMenu = open => {
  if (!menu || !burger) return;
  menu.classList.toggle('open', open);
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
if (burger) burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
if (menu) menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Generic reveal observer for standard sections
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in');
    io.unobserve(e.target);
  }
}), { threshold: .15 });
document.querySelectorAll('.reveal:not(.films-scene *):not(#bts *)').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 90 + 'ms';
  io.observe(el);
});

// Footer year
const yrEl = document.getElementById('yr');
if (yrEl) yrEl.textContent = new Date().getFullYear();

// Brand logos seamless loop
const lg = document.getElementById('lg');
if (lg) lg.innerHTML += lg.innerHTML;

// Global reduced motion query
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let isReducedMotion = motionQuery.matches;
motionQuery.addEventListener('change', e => {
  isReducedMotion = e.matches;
});

// =============================================================================
// TASK 1: Hero Animation & Interactive System (#home)
// =============================================================================
(() => {
  const hero = document.getElementById('home');
  if (!hero) return;

  const heroInner = document.getElementById('heroInner');
  const heroHeadline = document.getElementById('heroHeadline');
  const heroBgWord = document.getElementById('heroBgWord');
  const heroSpotlight = document.getElementById('heroSpotlight');
  const rotatingSlot = document.getElementById('rotatingSlot');
  const rotatingWord = document.getElementById('rotatingWord');
  const heroBtns = document.getElementById('heroBtns');

  const lineChars1 = heroHeadline ? heroHeadline.querySelector('.hero-line-1 .line-chars') : null;
  const lineChars3 = heroHeadline ? heroHeadline.querySelector('.hero-line-3 .line-chars') : null;

  function splitChars(container, baseDelay = 0) {
    if (!container) return baseDelay;
    const text = container.textContent.trim();
    container.innerHTML = '';
    let curDelay = baseDelay;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === ' ') {
        const space = document.createElement('span');
        space.className = 'char-wrap';
        space.innerHTML = '&nbsp;';
        container.appendChild(space);
      } else {
        const wrap = document.createElement('span');
        wrap.className = 'char-wrap';
        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = ch;
        span.style.animationDelay = `${curDelay}ms`;
        wrap.appendChild(span);
        container.appendChild(wrap);
        curDelay += 26;
      }
    }
    return curDelay;
  }

  let totalHeadlineDuration = 800;
  if (!isReducedMotion) {
    let delay = splitChars(lineChars1, 80);
    delay = Math.max(delay + 100, 320);
    const endDelay = splitChars(lineChars3, delay);
    totalHeadlineDuration = endDelay + 600;
  }

  // Nav Bar Fade-in After Headline Finishes
  if (nav) {
    if (isReducedMotion) {
      nav.classList.add('nav-visible');
    } else {
      setTimeout(() => {
        nav.classList.add('nav-visible');
      }, totalHeadlineDuration);
    }
  }

  // Rotating Word Cycler (every 2.4s)
  const heroWords = [
    'Advertising Films.',
    'Brand Stories.',
    'Digital Campaigns.',
    'Product Visuals.'
  ];
  let wordIndex = 0;
  let curWordEl = rotatingWord;

  if (rotatingSlot && curWordEl) {
    rotatingSlot.style.width = curWordEl.offsetWidth + 'px';

    if (!isReducedMotion) {
      setInterval(() => {
        if (document.hidden) return;
        const heroRect = hero.getBoundingClientRect();
        if (heroRect.bottom < 0 || heroRect.top > window.innerHeight) return;

        wordIndex = (wordIndex + 1) % heroWords.length;
        const nextText = heroWords[wordIndex];

        const nextEl = document.createElement('span');
        nextEl.className = 'rotating-word entering';
        nextEl.textContent = nextText;
        rotatingSlot.appendChild(nextEl);

        const nextWidth = nextEl.offsetWidth;
        rotatingSlot.style.width = nextWidth + 'px';

        requestAnimationFrame(() => {
          if (curWordEl) {
            curWordEl.classList.remove('current');
            curWordEl.classList.add('leaving');
            const oldEl = curWordEl;
            setTimeout(() => {
              if (oldEl && oldEl.parentElement) oldEl.remove();
            }, 600);
          }
          nextEl.classList.remove('entering');
          nextEl.classList.add('current');
          curWordEl = nextEl;
        });
      }, 2400);
    }
  }

  // Mouse spotlight, Parallax, Tilt, Magnetic Buttons
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let targetNormX = 0;
  let targetNormY = 0;
  let curNormX = 0;
  let curNormY = 0;
  let isMouseActive = false;
  let spotX = mouseX;
  let spotY = mouseY;
  let curSpotX = spotX;
  let curSpotY = spotY;

  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  window.addEventListener('mousemove', e => {
    isMouseActive = true;
    mouseX = e.clientX;
    mouseY = e.clientY;
    targetNormX = (mouseX / window.innerWidth) * 2 - 1;
    targetNormY = (mouseY / window.innerHeight) * 2 - 1;
    spotX = mouseX;
    const heroRect = hero.getBoundingClientRect();
    spotY = mouseY - heroRect.top;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    targetNormX = 0;
    targetNormY = 0;
  });

  const buttons = heroBtns ? [...heroBtns.querySelectorAll('.btn')] : [];

  function updateHero(timestamp) {
    const heroRect = hero.getBoundingClientRect();
    const isHeroVisible = heroRect.bottom > -50 && heroRect.top < window.innerHeight + 50;

    if (isHeroVisible && !isReducedMotion) {
      curNormX += (targetNormX - curNormX) * 0.08;
      curNormY += (targetNormY - curNormY) * 0.08;

      if (heroSpotlight) {
        if (isFinePointer && isMouseActive) {
          curSpotX += (spotX - curSpotX) * 0.08;
          curSpotY += (spotY - curSpotY) * 0.08;
        } else {
          const t = timestamp * 0.0008;
          const cx = heroRect.width * 0.5;
          const cy = heroRect.height * 0.5;
          curSpotX = cx + Math.sin(t) * (heroRect.width * 0.28);
          curSpotY = cy + Math.sin(2 * t) * (heroRect.height * 0.18);
        }
        heroSpotlight.style.transform = `translate3d(${(curSpotX - 260).toFixed(1)}px, ${(curSpotY - 260).toFixed(1)}px, 0)`;
      }

      if (heroBgWord) {
        const driftX = Math.sin(timestamp * 0.0004) * 25;
        const bgWordX = driftX + curNormX * 30;
        const bgWordY = curNormY * 16;
        heroBgWord.style.transform = `translate(calc(-50% + ${bgWordX.toFixed(1)}px), calc(-50% + ${bgWordY.toFixed(1)}px))`;
      }

      const line1 = heroHeadline ? heroHeadline.querySelector('.hero-line-1') : null;
      const line2 = heroHeadline ? heroHeadline.querySelector('.hero-line-2') : null;
      const line3 = heroHeadline ? heroHeadline.querySelector('.hero-line-3') : null;

      if (line1) line1.style.transform = `translate3d(${(curNormX * 6).toFixed(1)}px, ${(curNormY * 5).toFixed(1)}px, 0)`;
      if (line2) line2.style.transform = `translate3d(${(curNormX * 10).toFixed(1)}px, ${(curNormY * 8).toFixed(1)}px, 0)`;
      if (line3) line3.style.transform = `translate3d(${(curNormX * 14).toFixed(1)}px, ${(curNormY * 11).toFixed(1)}px, 0)`;

      const heroScroll = Math.max(0, -heroRect.top);
      const heroHeight = hero.offsetHeight || window.innerHeight;
      const scrollProgress = Math.min(1, heroScroll / heroHeight);

      const scrollScale = 1 - scrollProgress * 0.08;
      const scrollOpacity = Math.max(0, 1 - scrollProgress * 1.3);
      const scrollYOffset = -scrollProgress * 45;

      const tiltX = -curNormY * 4;
      const tiltY = curNormX * 4;

      if (heroInner) {
        heroInner.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(${scrollYOffset.toFixed(1)}px) scale(${scrollScale.toFixed(3)})`;
        heroInner.style.opacity = scrollOpacity.toFixed(3);
      }

      if (isFinePointer && buttons.length) {
        buttons.forEach(btn => {
          const btnRect = btn.getBoundingClientRect();
          const btnCenterX = btnRect.left + btnRect.width / 2;
          const btnCenterY = btnRect.top + btnRect.height / 2;
          const dist = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

          if (dist < 80) {
            const pullFactor = (1 - dist / 80) * 14;
            const pullAngle = Math.atan2(mouseY - btnCenterY, mouseX - btnCenterX);
            const pullX = Math.cos(pullAngle) * pullFactor;
            const pullY = Math.sin(pullAngle) * pullFactor;
            btn.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 0)`;
          } else {
            btn.style.transform = 'translate3d(0, 0, 0)';
          }
        });
      }
    }

    requestAnimationFrame(updateHero);
  }

  requestAnimationFrame(updateHero);
})();

// =============================================================================
// Behind the Production - Interactive 3D Fan Deck & Atmosphere
// =============================================================================
/* =============================================================================
 * BTS FAN DECK ANIMATION PARAMETERS (unchanged)
 *   Perspective 1400px; desktop card 240x330, mobile 170x235
 *   Active card: translateY(-24px) scale(1.08), zIndex 12
 *   |o| <= 2: tx = o*step, ty = a*a*10, rot = o*(11|9)deg, sc = 1 - a*0.06
 *   |o| >= 3: clamped at |o| = 3, opacity 0
 *   Auto-advance 5000ms, idle resume 8000ms
 * ============================================================================= */
(() => {
  const btsSection = document.getElementById('bts');
  const cardsContainer = document.getElementById('cards');
  const tabsContainer = document.getElementById('tabs');
  const tabSlider = document.getElementById('tabSlider');
  const tabProgress = document.getElementById('tabProgress');
  const cap = document.getElementById('cap');
  const btsHead = document.getElementById('btsHead');
  const btsTitle = document.getElementById('btsTitle');
  const btsBgText = document.getElementById('btsBgText');
  const sparksCanvas = document.getElementById('deckSparks');

  if (!cardsContainer || !tabsContainer) return;

  // 1. Data Source (js/bts.js with fallback)
  const btsData = (typeof BTS !== 'undefined' && Array.isArray(BTS) && BTS.length)
    ? BTS
    : [
      { src: "assets/videos/bts-1.mp4", poster: "assets/posters/bts-1.jpg", title: "BTS videos", subtitle: "On-set documentary footage", note: "Behind-the-scenes moments from previous projects." },
      { src: "assets/videos/bts-2.mp4", poster: "assets/posters/bts-2.jpg", title: "Camera & lighting", subtitle: "Technical visual craft", note: "Camera and lighting setups that shape every frame." },
      { src: "assets/videos/bts-3.mp4", poster: "assets/posters/bts-3.jpg", title: "Shooting sequences", subtitle: "Live action scene work", note: "Shooting sequences as they unfold on set." },
      { src: "assets/videos/bts-4.MOV", poster: "assets/posters/bts-4.jpg", title: "Direction & production", subtitle: "Guiding creative vision", note: "Direction and production activities, shot by shot." },
      { src: "assets/videos/bts-5.mp4", poster: "assets/posters/bts-5.jpg", title: "Set preparation", subtitle: "Environment & staging setup", note: "Set preparation and execution, from first setup to last." },
      { src: "assets/videos/bts-6.mp4", poster: "assets/posters/bts-6.jpg", title: "Behind the scenes 06", subtitle: "Cinematic execution", note: "Capturing candid production moments and technical precision." },
      { src: "assets/videos/bts-7.MOV", poster: "assets/posters/bts-7.jpg", title: "Behind the scenes 07", subtitle: "Lighting & sound staging", note: "Balancing dynamic lighting configurations and on-location audio." },
      { src: "assets/videos/bts-8.MOV", poster: "assets/posters/bts-8.jpg", title: "Behind the scenes 08", subtitle: "Post-shoot wrap & review", note: "Reviewing footage and orchestrating post-production alignment." }
    ];

  const totalCards = btsData.length;
  let activeIndex = Math.min(2, totalCards - 1);
  let hasFannedOut = false;
  let isHoveringActive = false;
  let tiltX = 0;
  let tiltY = 0;
  let progressStartTime = 0;
  let isPaused = false;
  let idleResumeTimer = null;
  const AUTOPLAY_DURATION = 5000;

  // 2. Generate Tabs dynamically
  const existingButtons = tabsContainer.querySelectorAll('button');
  existingButtons.forEach(btn => btn.remove());

  btsData.forEach((item, i) => {
    const btn = document.createElement('button');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(i === activeIndex));
    btn.setAttribute('data-idx', String(i));
    if (i === activeIndex) btn.classList.add('on');
    btn.textContent = item.title;
    tabsContainer.appendChild(btn);
  });

  // 3. Generate Cards dynamically
  cardsContainer.innerHTML = btsData.map((item, i) => {
    const numStr = String(i + 1).padStart(2, '0');
    const totalStr = String(totalCards).padStart(2, '0');
    const posterTag = item.poster
      ? `<img class="fc-poster" src="${item.poster}" alt="${item.title}" loading="lazy" />`
      : '';
    return `
      <figure class="fc" data-idx="${i}" tabindex="0" role="button" aria-label="${item.title}" aria-selected="${i === activeIndex}">
        <div class="fc-inner">
          <span class="fc-idx"><span class="digit-roll">${numStr}</span> / ${totalStr}</span>
          <div class="fc-placeholder"><span class="fc-coming-soon">Video coming soon</span></div>
          ${posterTag}
          <video muted loop playsinline preload="none" data-src="${item.src}"></video>
          <div class="fc-sheen" aria-hidden="true"></div>
          <div class="fc-highlight" aria-hidden="true"></div>
          <div class="fc-overlay">
            <h3>${item.title}</h3>
            <p>${item.subtitle || ''}</p>
          </div>
        </div>
      </figure>
    `;
  }).join('');

  const fcs = [...cardsContainer.querySelectorAll('.fc')];
  const tabs = [...tabsContainer.querySelectorAll('button')];
  const btsNotes = btsData.map(d => d.note || d.subtitle || d.title);

  // 4. Header word-by-word reveal split
  if (btsTitle && !isReducedMotion) {
    const rawTitle = btsTitle.textContent.trim();
    const words = rawTitle.split(/\s+/);
    btsTitle.innerHTML = '';
    words.forEach((word, wIdx) => {
      const wrap = document.createElement('span');
      wrap.className = 'word-wrap';
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = word;
      span.style.transitionDelay = `${180 + wIdx * 70}ms`;
      wrap.appendChild(span);
      btsTitle.appendChild(wrap);
    });
  }

  function isBtsInView() {
    if (!btsSection) return false;
    const rect = btsSection.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  // 5. Sparks Canvas (<= 18 particles, pauses when offscreen or hidden)
  let sparksCtx = null;
  let ambientSparks = [];
  let burstSparks = [];

  if (sparksCanvas) {
    sparksCtx = sparksCanvas.getContext('2d');
    function resizeSparks() {
      const rect = sparksCanvas.getBoundingClientRect();
      sparksCanvas.width = rect.width;
      sparksCanvas.height = rect.height;
    }
    resizeSparks();
    window.addEventListener('resize', resizeSparks, { passive: true });

    for (let i = 0; i < 18; i++) {
      ambientSparks.push({
        x: Math.random() * (sparksCanvas.width || 800),
        y: Math.random() * (sparksCanvas.height || 400),
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.3 - Math.random() * 0.5,
        size: 1.2 + Math.random() * 2.2,
        alpha: 0.2 + Math.random() * 0.5,
        color: i % 3 === 0 ? '#ff4d63' : (i % 2 === 0 ? '#b3122a' : '#ff7b00')
      });
    }
  }

  function triggerSparkBurst() {
    if (!sparksCanvas) return;
    const cw = sparksCanvas.width;
    const ch = sparksCanvas.height;
    const originX = cw / 2;
    const originY = ch * 0.65;

    for (let i = 0; i < 20; i++) {
      const angle = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.4;
      const speed = 1.8 + Math.random() * 3.5;
      burstSparks.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        size: 1.8 + Math.random() * 2.5,
        alpha: 1,
        decay: 0.02 + Math.random() * 0.025,
        color: i % 2 === 0 ? '#ff4d63' : (i % 3 === 0 ? '#ffaa00' : '#b3122a')
      });
    }
  }

  function renderSparks() {
    if (!sparksCtx || !sparksCanvas) return;
    const w = sparksCanvas.width;
    const h = sparksCanvas.height;
    sparksCtx.clearRect(0, 0, w, h);

    if (isBtsInView() && !document.hidden && !isReducedMotion) {
      sparksCtx.shadowBlur = 8;
      ambientSparks.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) {
          p.y = h;
          p.x = Math.random() * w;
        }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;

        sparksCtx.shadowColor = p.color;
        sparksCtx.fillStyle = p.color;
        sparksCtx.globalAlpha = p.alpha;
        sparksCtx.beginPath();
        sparksCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        sparksCtx.fill();
      });

      for (let i = burstSparks.length - 1; i >= 0; i--) {
        const bp = burstSparks[i];
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.vy += 0.06;
        bp.alpha -= bp.decay;
        bp.size = Math.max(0, bp.size - 0.02);

        if (bp.alpha <= 0 || bp.size <= 0) {
          burstSparks.splice(i, 1);
          continue;
        }

        sparksCtx.shadowColor = bp.color;
        sparksCtx.fillStyle = bp.color;
        sparksCtx.globalAlpha = bp.alpha;
        sparksCtx.beginPath();
        sparksCtx.arc(bp.x, bp.y, bp.size, 0, Math.PI * 2);
        sparksCtx.fill();
      }
      sparksCtx.globalAlpha = 1;
      sparksCtx.shadowBlur = 0;
    }

    requestAnimationFrame(renderSparks);
  }

  if (sparksCanvas) {
    requestAnimationFrame(renderSparks);
  }

  function updateTabSlider() {
    if (!tabSlider) return;
    const activeTab = tabs[activeIndex];
    if (activeTab) {
      tabSlider.style.left = `${activeTab.offsetLeft}px`;
      tabSlider.style.width = `${activeTab.offsetWidth}px`;

      // Smooth scroll active tab into view if row overflows
      if (tabsContainer.scrollWidth > tabsContainer.clientWidth) {
        const tabLeft = activeTab.offsetLeft;
        const tabWidth = activeTab.offsetWidth;
        const containerWidth = tabsContainer.clientWidth;
        const targetScroll = tabLeft - (containerWidth / 2) + (tabWidth / 2);
        tabsContainer.scrollTo({
          left: Math.max(0, targetScroll),
          behavior: 'smooth'
        });
      }
    }
  }

  let fanTime = 0;
  function updateBtsDeck(stagger = false, isInitial = false) {
    const isMobile = window.innerWidth < 760;
    const cardWidth = isMobile ? 170 : 240;
    const stageWidth = cardsContainer.offsetWidth || (isMobile ? 360 : 960);
    let stepMultiplier = isMobile ? (stageWidth < 380 ? 0.42 : 0.48) : 0.55;
    let step = stepMultiplier * cardWidth;

    // Check if maximum visible span exceeds stage width, adjust step smoothly if needed
    const maxOffset = Math.min(3, Math.floor((fcs.length - 1) / 2));
    if (maxOffset > 0 && (maxOffset * 2 * step + cardWidth * 0.95) > stageWidth) {
      step = Math.max(isMobile ? 38 : 55, (stageWidth - cardWidth * 0.95) / (maxOffset * 2));
    }

    fcs.forEach((card, i) => {
      const o = (hasFannedOut || isReducedMotion) ? (i - activeIndex) : 0;
      const a = Math.abs(o);
      const isCenter = o === 0;

      card.classList.toggle('active', isCenter);
      card.style.willChange = 'transform, opacity';

      if (stagger && !isReducedMotion) {
        card.style.transitionDelay = `${a * 90}ms`;
      } else {
        card.style.transitionDelay = '0ms';
      }

      if (isCenter) {
        card.style.transform = `translateX(0px) translateY(-24px) rotate(0deg) scale(1.08)`;
        card.style.zIndex = '12';
        card.style.opacity = '1';
        card.style.pointerEvents = 'auto';
        card.setAttribute('aria-selected', 'true');
      } else if (a <= 2) {
        const tx = o * step;
        const ty = a * a * 10;
        const rot = o * (isMobile ? 9 : 11);
        const sc = 1 - a * 0.06;
        card.style.transform = `translateX(${tx.toFixed(1)}px) translateY(${ty.toFixed(1)}px) rotate(${rot}deg) scale(${sc.toFixed(3)})`;
        card.style.zIndex = String(10 - a);
        card.style.opacity = (1 - a * 0.1).toFixed(2);
        card.style.pointerEvents = 'auto';
        card.setAttribute('aria-selected', 'false');
      } else {
        const sign = o > 0 ? 1 : -1;
        const clampedO = sign * 3;
        const tx = clampedO * step;
        const ty = 90; // 3 * 3 * 10
        const rot = clampedO * (isMobile ? 9 : 11);
        const sc = 1 - 3 * 0.06; // 0.82
        card.style.transform = `translateX(${tx.toFixed(1)}px) translateY(${ty.toFixed(1)}px) rotate(${rot}deg) scale(${sc.toFixed(3)})`;
        card.style.zIndex = String(Math.max(1, 10 - a));
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.setAttribute('aria-selected', 'false');
      }

      // Reset will-change after transition completes
      setTimeout(() => {
        card.style.willChange = 'auto';
      }, 950);

      // Memory-efficient video loading & playback
      const v = card.querySelector('video');
      if (v) {
        if (a <= 2) {
          if (!v.src && v.dataset.src) {
            v.src = v.dataset.src;
            v.preload = 'metadata';
          }
          if (isCenter && card.classList.contains('ready') && isBtsInView() && !document.hidden) {
            v.play().catch(() => { });
          } else {
            if (!v.paused) v.pause();
          }
        } else {
          if (!v.paused) v.pause();
          if (v.hasAttribute('src')) {
            v.removeAttribute('src');
            v.load();
          }
          v.preload = 'none';
        }
      }
    });

    tabs.forEach((t, i) => {
      const isSelected = i === activeIndex;
      t.classList.toggle('on', isSelected);
      t.setAttribute('aria-selected', String(isSelected));
    });

    updateTabSlider();

    if (cap && btsNotes[activeIndex]) {
      if (!isInitial) {
        cap.style.opacity = '0';
        cap.style.transform = 'translateY(8px)';
        setTimeout(() => {
          cap.textContent = btsNotes[activeIndex];
          cap.style.opacity = '1';
          cap.style.transform = 'translateY(0)';
        }, 180);
      } else {
        cap.textContent = btsNotes[activeIndex];
      }
    }
  }

  function rollDigits(newIdx) {
    fcs.forEach((card, i) => {
      const rollEl = card.querySelector('.digit-roll');
      if (rollEl) {
        rollEl.classList.add('roll-out');
        setTimeout(() => {
          rollEl.textContent = String(i + 1).padStart(2, '0');
          rollEl.classList.remove('roll-out');
          rollEl.classList.add('roll-in');
          requestAnimationFrame(() => {
            rollEl.classList.remove('roll-in');
          });
        }, 180);
      }
    });
  }

  function setBtsActive(idx, userInitiated = false) {
    if (idx < 0 || idx >= fcs.length) return;
    activeIndex = idx;
    isHoveringActive = false;
    tiltX = 0;
    tiltY = 0;

    const activeCard = fcs[activeIndex];
    if (activeCard && !isReducedMotion) {
      activeCard.classList.remove('sweep');
      void activeCard.offsetWidth;
      activeCard.classList.add('sweep');
      setTimeout(() => {
        activeCard.classList.remove('sweep');
      }, 900);
    }

    rollDigits(activeIndex);
    triggerSparkBurst();
    updateBtsDeck(false);

    progressStartTime = performance.now();
    if (tabProgress) {
      tabProgress.style.transform = 'scaleX(0)';
    }

    if (userInitiated) {
      isPaused = true;
      if (idleResumeTimer) clearTimeout(idleResumeTimer);
      idleResumeTimer = setTimeout(() => {
        isPaused = false;
        progressStartTime = performance.now();
      }, 8000);
    }
  }

  function autoPlayLoop(now) {
    if (!isReducedMotion && hasFannedOut && isBtsInView() && !document.hidden && !isPaused) {
      if (!progressStartTime) progressStartTime = now;
      const elapsed = now - progressStartTime;
      const progress = Math.min(1, elapsed / AUTOPLAY_DURATION);

      if (tabProgress) {
        tabProgress.style.transform = `scaleX(${progress.toFixed(3)})`;
      }

      if (elapsed >= AUTOPLAY_DURATION) {
        progressStartTime = now;
        setBtsActive((activeIndex + 1) % fcs.length, false);
      }
    } else {
      progressStartTime = now;
    }

    // Background outlined text parallax
    if (btsBgText && isBtsInView() && !isReducedMotion) {
      const rect = btsSection.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const shiftX = (progress - 0.5) * 160;
      btsBgText.style.transform = `translate(calc(-50% + ${shiftX.toFixed(1)}px), 0)`;
    }

    // Idle float and mouse tilt on the ACTIVE CARD's inner wrapper ONLY
    if (hasFannedOut && isBtsInView() && !isReducedMotion) {
      fanTime = now * 0.002;
      const bob = Math.sin(fanTime) * 5;
      const activeCard = fcs[activeIndex];
      if (activeCard) {
        const inner = activeCard.querySelector('.fc-inner');
        if (inner) {
          const tX = isHoveringActive ? tiltX : 0;
          const tY = isHoveringActive ? tiltY : 0;
          inner.style.transform = `translateY(${bob.toFixed(2)}px) rotateX(${tX.toFixed(1)}deg) rotateY(${tY.toFixed(1)}deg)`;
        }
      }
    }

    requestAnimationFrame(autoPlayLoop);
  }

  requestAnimationFrame(autoPlayLoop);

  btsSection.addEventListener('mouseenter', () => { isPaused = true; });
  btsSection.addEventListener('mouseleave', () => {
    isPaused = false;
    progressStartTime = performance.now();
  });

  tabs.forEach((tab, i) => {
    tab.onclick = () => setBtsActive(i, true);
  });

  fcs.forEach((card, i) => {
    card.onclick = () => setBtsActive(i, true);
    card.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setBtsActive(i, true);
      }
    };
  });

  window.addEventListener('keydown', e => {
    if (!isBtsInView()) return;
    if (e.key === 'ArrowLeft') {
      if (activeIndex > 0) setBtsActive(activeIndex - 1, true);
    } else if (e.key === 'ArrowRight') {
      if (activeIndex < fcs.length - 1) setBtsActive(activeIndex + 1, true);
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  cardsContainer.addEventListener('touchstart', e => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  cardsContainer.addEventListener('touchend', e => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    const diffX = e.changedTouches[0].screenX - touchStartX;
    const diffY = e.changedTouches[0].screenY - touchStartY;
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 35) {
      if (diffX < 0 && activeIndex < fcs.length - 1) {
        setBtsActive(activeIndex + 1, true);
      } else if (diffX > 0 && activeIndex > 0) {
        setBtsActive(activeIndex - 1, true);
      }
    }
  }, { passive: true });

  const isBtsFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (isBtsFinePointer) {
    let cachedActiveRect = null;
    const updateActiveRect = () => {
      const activeCard = fcs[activeIndex];
      if (activeCard) cachedActiveRect = activeCard.getBoundingClientRect();
    };

    cardsContainer.addEventListener('mouseenter', updateActiveRect, { passive: true });
    window.addEventListener('resize', () => { cachedActiveRect = null; }, { passive: true });

    cardsContainer.addEventListener('mousemove', e => {
      const activeCard = fcs[activeIndex];
      if (!activeCard) return;
      if (!cachedActiveRect) updateActiveRect();
      const rect = cachedActiveRect;
      if (!rect) return;

      const isInside = (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      );

      const highlight = activeCard.querySelector('.fc-highlight');

      if (isInside) {
        isHoveringActive = true;
        const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        tiltX = -normY * 6;
        tiltY = normX * 6;

        if (highlight) {
          const localX = e.clientX - rect.left;
          const localY = e.clientY - rect.top;
          highlight.style.background = `radial-gradient(circle 180px at ${localX}px ${localY}px, rgba(255, 255, 255, 0.22) 0%, transparent 65%)`;
          highlight.style.opacity = '1';
        }
      } else if (isHoveringActive) {
        isHoveringActive = false;
        tiltX = 0;
        tiltY = 0;
        if (highlight) highlight.style.opacity = '0';
      }
    }, { passive: true });

    cardsContainer.addEventListener('mouseleave', () => {
      if (isHoveringActive) {
        isHoveringActive = false;
        tiltX = 0;
        tiltY = 0;
        const activeCard = fcs[activeIndex];
        if (activeCard) {
          const highlight = activeCard.querySelector('.fc-highlight');
          if (highlight) highlight.style.opacity = '0';
        }
      }
    }, { passive: true });
  }

  // Entrance observer for #bts section
  const btsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (btsHead) btsHead.classList.add('in');

        if (!hasFannedOut) {
          if (isReducedMotion) {
            hasFannedOut = true;
            updateBtsDeck(false, true);
          } else {
            fcs.forEach(card => {
              card.style.transform = 'translateX(0) translateY(40px) rotateY(-70deg) scale(0.7)';
              card.style.opacity = '0';
            });
            setTimeout(() => {
              hasFannedOut = true;
              updateBtsDeck(true, true);
              progressStartTime = performance.now();
            }, 950);
          }
        } else {
          const activeCard = fcs[activeIndex];
          const v = activeCard ? activeCard.querySelector('video') : null;
          if (v && activeCard.classList.contains('ready') && !document.hidden) {
            v.play().catch(() => { });
          }
        }
      } else {
        fcs.forEach(c => {
          const v = c.querySelector('video');
          if (v && !v.paused) v.pause();
        });
      }
    });
  }, { threshold: 0.18 });

  if (btsSection) {
    btsObserver.observe(btsSection);
  }

  // Safety net: ensure btsHead is visible if in viewport for > 1s
  const btsSafetyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          if (btsHead && !btsHead.classList.contains('in')) {
            btsHead.classList.add('in');
          }
        }, 1000);
      }
    });
  }, { threshold: 0.1 });

  if (btsSection) {
    btsSafetyObserver.observe(btsSection);
  }

  updateBtsDeck(false, true);

  // Debounced Resize
  let btsResizeTimeout = null;
  window.addEventListener('resize', () => {
    if (btsResizeTimeout) clearTimeout(btsResizeTimeout);
    btsResizeTimeout = setTimeout(() => {
      updateBtsDeck(false);
    }, 150);
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      fcs.forEach(c => {
        const v = c.querySelector('video');
        if (v && !v.paused) v.pause();
      });
    } else if (isBtsInView()) {
      const activeCard = fcs[activeIndex];
      const v = activeCard ? activeCard.querySelector('video') : null;
      if (v && activeCard.classList.contains('ready')) {
        v.play().catch(() => { });
      }
    }
  });

  // BTS video & poster loading - auto-detect when file is ready
  fcs.forEach(card => {
    const v = card.querySelector('video');
    const p = card.querySelector('img.fc-poster');
    const onReady = () => card.classList.add('ready');

    if (p) {
      if (p.complete && p.naturalWidth > 0) onReady();
      else p.addEventListener('load', onReady, { once: true });
    }
    if (v) {
      v.addEventListener('loadeddata', onReady, { once: true });
      v.addEventListener('canplay', onReady, { once: true });
      v.addEventListener('error', () => {
        // Missing video keeps poster or placeholder
      }, { once: true });
    }
  });
})();

// =============================================================================
// Our Expertise Section Animation & Interactive System (#expertise)
// =============================================================================
(() => {
  const expSection = document.getElementById('expertise');
  if (!expSection) return;

  const expBgText = document.getElementById('expBgText');
  const expHead = document.getElementById('expHead');
  const expTitle = document.getElementById('expTitle');
  const expRule = document.getElementById('expRule');
  const expertiseList = document.getElementById('expertiseList');

  if (!expertiseList) return;

  // 1. Heading Word-by-Word Splitting
  if (expTitle) {
    const rawWords = expTitle.textContent.trim().split(/\s+/);
    expTitle.innerHTML = rawWords.map((word, i) => `
      <span class="exp-word-mask">
        <span class="exp-word" style="transition-delay: ${i * 70}ms">${word}</span>
      </span>
    `).join(' ');
  }

  const expWords = expTitle ? expTitle.querySelectorAll('.exp-word') : [];

  // Heading Entrance Observer
  if (expHead) {
    const headObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          headObserver.unobserve(entry.target);
          if (isReducedMotion) {
            expWords.forEach(w => {
              w.classList.add('in', 'landed');
            });
            if (expRule) expRule.classList.add('in');
          } else {
            expWords.forEach(w => w.classList.add('in'));
            if (expRule) expRule.classList.add('in');
            setTimeout(() => {
              expWords.forEach(w => w.classList.add('landed'));
            }, 800 + expWords.length * 70);
          }
        }
      });
    }, { threshold: 0.15 });

    headObserver.observe(expHead);
  }

  // 2. Enrich Grid Items (Numbering, Dots, Pulse Rings, Spotlights, Arrows)
  const items = Array.from(expertiseList.querySelectorAll('li'));
  items.forEach((li, idx) => {
    const text = li.innerHTML;
    li.innerHTML = `
      <span class="exp-spotlight" aria-hidden="true"></span>
      <span class="exp-bg-fill" aria-hidden="true"></span>
      <span class="exp-bullet" aria-hidden="true">
        <span class="exp-ring" style="animation-delay: ${(idx * 0.35).toFixed(2)}s"></span>
        <span class="exp-dot"></span>
      </span>
      <span class="exp-text">${text}</span>
      <span class="exp-num" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span>
      <span class="exp-arrow" aria-hidden="true">↗</span>
    `;
  });

  // 3. Grid Entrance Observer
  const gridObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        gridObserver.unobserve(entry.target);

        if (isReducedMotion) {
          items.forEach(li => {
            li.classList.add('landed');
          });
          expertiseList.classList.add('borders-drawn');
          return;
        }

        let landedCount = 0;
        const totalItems = items.length;

        function markItemLanded(li) {
          if (li.classList.contains('landed')) return;
          li.classList.remove('entering');
          li.classList.add('landed');
          li.style.willChange = 'auto';
          li.style.filter = 'none';
          li.style.clipPath = 'none';
          li.style.transform = '';
          landedCount++;
          if (landedCount >= Math.floor(totalItems * 0.6)) {
            expertiseList.classList.add('borders-drawn');
          }
        }

        items.forEach((li, idx) => {
          li.style.transitionDelay = `${idx * 80}ms`;
          li.classList.add('entering');
          requestAnimationFrame(() => {
            li.classList.add('in');
          });

          const onTransitionEnd = e => {
            if (e.propertyName === 'transform' || e.propertyName === 'opacity') {
              li.removeEventListener('transitionend', onTransitionEnd);
              markItemLanded(li);
            }
          };
          li.addEventListener('transitionend', onTransitionEnd);

          setTimeout(() => markItemLanded(li), 800 + idx * 80 + 150);
        });

        setTimeout(() => {
          items.forEach(li => markItemLanded(li));
          expertiseList.classList.add('borders-drawn');
        }, 1200 + totalItems * 80);
      }
    });
  }, { threshold: 0.2 });

  gridObserver.observe(expertiseList);

  // 4. Desktop Proximity Spotlight
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isFinePointer) {
    items.forEach(li => {
      let rect = null;
      let rafPending = false;
      let curX = 0, curY = 0;

      li.addEventListener('mouseenter', () => {
        rect = li.getBoundingClientRect();
      });

      li.addEventListener('mousemove', e => {
        if (!rect) rect = li.getBoundingClientRect();
        curX = e.clientX - rect.left;
        curY = e.clientY - rect.top;

        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(() => {
            li.style.setProperty('--mx', `${curX}px`);
            li.style.setProperty('--my', `${curY}px`);
            rafPending = false;
          });
        }
      });

      li.addEventListener('mouseleave', () => {
        rect = null;
      });
    });
  }

  // 5. Background Word "EXPERTISE" Parallax Scroll Drift
  if (expBgText && !isReducedMotion) {
    let driftRafPending = false;

    function updateBgDrift() {
      const rect = expSection.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const p = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const driftX = (p - 0.5) * 120;
        expBgText.style.transform = `translate(calc(-50% + ${driftX.toFixed(1)}px), -50%)`;
      }
      driftRafPending = false;
    }

    window.addEventListener('scroll', () => {
      if (!driftRafPending) {
        driftRafPending = true;
        requestAnimationFrame(updateBgDrift);
      }
    }, { passive: true });
  }

  // 6. Ambient Light Sweep & Animation Pausing when Offscreen or Hidden
  const visibilityObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !document.hidden) {
        expertiseList.classList.remove('sweep-paused');
      } else {
        expertiseList.classList.add('sweep-paused');
      }
    });
  }, { threshold: 0.05 });

  visibilityObserver.observe(expSection);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      expertiseList.classList.add('sweep-paused');
    } else {
      const rect = expSection.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        expertiseList.classList.remove('sweep-paused');
      }
    }
  });
})();

// =============================================================================
// FILMS SECTION - Simple static grid (no scroll animation, no pinning, no 3D)
// Keeps: justified-row layout, lazy video loading, hover preview, PLAY cursor,
//        fullscreen lightbox with #film-N deep links.
// =============================================================================
(() => {
  const workSection = document.getElementById('work');
  if (!workSection) return;

  const filmsGrid = document.getElementById('filmsGrid');
  if (!filmsGrid) return;

  // Lightbox state (declared early so every handler below can read it)
  let isLbOpen = false;
  let currentLbIndex = 0;

  // 1. Data Source (Position-based dynamic numbering)
  const filmsCatalog = (typeof FILMS !== 'undefined' && Array.isArray(FILMS) && FILMS.length)
    ? FILMS
    : [
      { src: 'assets/videos/film-01.mp4', title: 'Film 01', category: 'Advertising Film', orientation: 'portrait', ratio: '9/16' },
      { src: 'assets/videos/film-02.mp4', title: 'Film 02', category: 'Brand Story', orientation: 'landscape', ratio: '16/9' },
      { src: 'assets/videos/film-03.mp4', title: 'Film 03', category: 'Digital Campaign', orientation: 'landscape', ratio: '16/9' },
      { src: 'assets/videos/film-04.mp4', title: 'Film 04', category: 'Commercial Production', orientation: 'landscape', ratio: '16/9' },
      { src: 'assets/videos/film-05.mp4', title: 'Film 05', category: 'Fashion Reel', orientation: 'portrait', ratio: '9/16' },
      { src: 'assets/videos/film-06.mp4', title: 'Film 06', category: 'Brand Identity', orientation: 'landscape', ratio: '16/9' }
    ];

  function parseRatio(r) {
    if (typeof r === 'number' && !isNaN(r) && r > 0) return Math.max(0.5, Math.min(2.4, r));
    if (typeof r === 'string' && r.includes('/')) {
      const parts = r.split('/').map(Number);
      if (parts[0] && parts[1] && !isNaN(parts[0]) && !isNaN(parts[1]) && parts[1] > 0) {
        return Math.max(0.5, Math.min(2.4, parts[0] / parts[1]));
      }
    }
    return 16 / 9;
  }

  const filmsList = filmsCatalog.map((f, i) => {
    const r = parseRatio(f.ratio || (f.orientation === 'portrait' ? '9/16' : '16/9'));
    const orientation = f.orientation || (r > 1.05 ? 'landscape' : (r < 0.95 ? 'portrait' : 'square'));
    const posTitle = `Film ${String(i + 1).padStart(2, '0')}`;
    return {
      ...f,
      index: i,
      r,
      orientation,
      title: posTitle,
      category: f.category || 'Production'
    };
  });

  // 2. Justified Rows Computation Algorithm
  const GAP = 16;
  function computeJustifiedRows(items, containerW, isMobile) {
    const W = containerW;
    const targetH = W >= 1100 ? 300 : 240;
    const maxH = targetH * 1.35;
    const minH = targetH * 0.70;

    if (isMobile) {
      const rows = [];
      let i = 0;
      while (i < items.length) {
        const it = items[i];
        if (it.r >= 0.95) {
          const h = Math.round(W / it.r);
          rows.push({
            height: h,
            isComplete: true,
            isCentered: false,
            items: [{ ...it, width: W, height: h }]
          });
          i++;
        } else {
          if (i + 1 < items.length && items[i + 1].r < 0.95) {
            const it2 = items[i + 1];
            const pairW = Math.round((W - GAP) / 2);
            const avgR = (it.r + it2.r) / 2;
            const h = Math.round(pairW / avgR);
            rows.push({
              height: h,
              isComplete: true,
              isCentered: false,
              items: [
                { ...it, width: pairW, height: h },
                { ...it2, width: W - GAP - pairW, height: h }
              ]
            });
            i += 2;
          } else {
            const pW = Math.round(W * 0.64);
            const pH = Math.round(pW / it.r);
            rows.push({
              height: pH,
              isComplete: false,
              isCentered: true,
              items: [{ ...it, width: pW, height: pH }]
            });
            i++;
          }
        }
      }
      return rows;
    }

    const n = items.length;
    if (n === 0) return [];
    if (n === 1) {
      const it = items[0];
      const w = Math.min(W, Math.round(targetH * it.r));
      return [{
        height: targetH,
        isComplete: false,
        isCentered: true,
        items: [{ ...it, width: w, height: targetH }]
      }];
    }

    const dp = new Array(n + 1).fill(Infinity);
    const parent = new Array(n + 1).fill(-1);
    dp[0] = 0;

    for (let i = 0; i < n; i++) {
      if (dp[i] === Infinity) continue;
      let sumR = 0;
      for (let k = 1; k <= 4 && i + k <= n; k++) {
        const j = i + k;
        sumR += items[j - 1].r;
        const gaps = (k - 1) * GAP;
        const h = (W - gaps) / sumR;
        const isLast = (j === n);

        let cost = 0;
        if (isLast) {
          if (k === 1 && n > 1) {
            cost = 60000;
          } else if (h > maxH) {
            cost = 30;
          } else if (h < minH) {
            cost = Math.pow(minH - h, 2) * 5 + 400;
          } else {
            cost = Math.pow(h - targetH, 2);
          }
        } else {
          if (h > maxH) {
            cost = Math.pow(h - maxH, 2) * 8 + 1200;
          } else if (h < minH) {
            cost = Math.pow(minH - h, 2) * 8 + 1200;
          } else {
            cost = Math.pow(h - targetH, 2);
          }
        }

        if (dp[i] + cost < dp[j]) {
          dp[j] = dp[i] + cost;
          parent[j] = i;
        }
      }
    }

    const rowSlices = [];
    let curr = n;
    while (curr > 0) {
      const prev = parent[curr];
      rowSlices.unshift([prev, curr]);
      curr = prev;
    }

    return rowSlices.map(([st, end], rIdx) => {
      const rowItems = items.slice(st, end);
      const k = rowItems.length;
      const gaps = (k - 1) * GAP;
      const sumR = rowItems.reduce((acc, it) => acc + it.r, 0);
      let h = (W - gaps) / sumR;
      const isLast = (rIdx === rowSlices.length - 1);

      if (isLast && (h > maxH || k === 1)) {
        h = targetH;
        const formattedItems = rowItems.map(it => ({
          ...it,
          width: Math.round(targetH * it.r),
          height: targetH
        }));
        return { height: h, isComplete: false, isCentered: true, items: formattedItems };
      }

      h = Math.min(h, maxH);
      let totalW = 0;
      const formattedItems = rowItems.map((it, idx) => {
        let itemW;
        if (idx === k - 1) {
          itemW = W - gaps - totalW;
        } else {
          itemW = Math.round(h * it.r);
          totalW += itemW;
        }
        return { ...it, width: itemW, height: Math.round(h) };
      });

      return { height: Math.round(h), isComplete: true, isCentered: false, items: formattedItems };
    });
  }

  // 3. DOM Construction and Layout
  let filmTiles = [];
  let computedRowsData = [];

  function renderLayout(initial = false) {
    const gridRect = filmsGrid.getBoundingClientRect();
    const containerW = Math.round(filmsGrid.clientWidth || gridRect.width || (window.innerWidth < 1100 ? (window.innerWidth <= 600 ? window.innerWidth - 28 : window.innerWidth * 0.92) : 1100));
    const isMobile = window.innerWidth <= 600;
    computedRowsData = computeJustifiedRows(filmsList, containerW, isMobile);

    if (initial) {
      filmsGrid.innerHTML = '';
      filmTiles = [];

      computedRowsData.forEach((row, rIdx) => {
        const rowEl = document.createElement('div');
        rowEl.className = 'films-row' + (row.isCentered ? ' centered' : '');
        rowEl.dataset.rowIndex = String(rIdx);

        row.items.forEach(it => {
          const tile = document.createElement('figure');
          tile.className = 'tile landed';
          tile.dataset.index = String(it.index);
          tile.dataset.rowIndex = String(rIdx);
          tile.dataset.landed = 'true';
          tile.style.width = `${it.width}px`;
          tile.style.height = `${it.height}px`;
          tile.style.aspectRatio = `${it.r || (16 / 9)}`;

          tile.innerHTML = `
            <div class="tile-inner" data-placeholder="${it.title}">
              <span class="tile-idx">${String(it.index + 1).padStart(2, '0')}</span>
              <video muted loop playsinline preload="none" data-src="${it.src}" ${it.poster ? `poster="${it.poster}"` : ''}></video>
              <figcaption>${it.title}</figcaption>
            </div>
          `;

          rowEl.appendChild(tile);
          filmTiles.push(tile);
        });

        filmsGrid.appendChild(rowEl);
      });
    } else {
      // Smooth update without recreating elements
      const rowElements = [...filmsGrid.querySelectorAll('.films-row')];
      computedRowsData.forEach((row, rIdx) => {
        const rowEl = rowElements[rIdx];
        if (!rowEl) return;
        rowEl.className = 'films-row' + (row.isCentered ? ' centered' : '');

        const tileElements = [...rowEl.querySelectorAll('.tile')];
        row.items.forEach((it, cIdx) => {
          const tile = tileElements[cIdx];
          if (!tile) return;
          tile.style.width = `${it.width}px`;
          tile.style.height = `${it.height}px`;
          tile.style.aspectRatio = `${it.r || (16 / 9)}`;
        });
      });
    }
  }

  renderLayout(true);

  // Debounced resize handler (150 ms)
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      renderLayout(false);
    }, 150);
  }, { passive: true });

  // 4. Smooth ratio update when real video metadata loads
  function setupMetadataDetect() {
    filmTiles.forEach(tile => {
      const v = tile.querySelector('video');
      const idx = parseInt(tile.dataset.index, 10);
      if (!v || isNaN(idx) || !filmsList[idx]) return;

      v.addEventListener('loadedmetadata', () => {
        if (v.videoWidth && v.videoHeight) {
          const realRatio = v.videoWidth / v.videoHeight;
          const configuredRatio = filmsList[idx].r;
          if (Math.abs(realRatio - configuredRatio) > 0.08) {
            filmsList[idx].r = Math.max(0.5, Math.min(2.4, realRatio));
            filmsList[idx].orientation = realRatio > 1.05 ? 'landscape' : (realRatio < 0.95 ? 'portrait' : 'square');
            setTimeout(() => renderLayout(false), 300);
          }
        }
      }, { once: true });
    });
  }

  setupMetadataDetect();

  // 5. Video Lazy Loading (rootMargin: 400px) & Memory Unload when > 1.5 screens away
  let activeHoverVideo = null;
  let hoverVideoTimer = null;

  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const tile = entry.target;
      const v = tile.querySelector('video');
      if (!v) return;

      if (entry.isIntersecting) {
        const markReady = () => {
          if (!tile.classList.contains('ready')) {
            tile.classList.add('ready');
          }
          if (tile._safetyTimer) {
            clearTimeout(tile._safetyTimer);
            tile._safetyTimer = null;
          }
        };

        if (!v.src && v.dataset.src) {
          v.src = v.dataset.src;
          v.preload = 'auto';

          if (v.readyState >= 2) {
            markReady();
          } else {
            v.addEventListener('loadeddata', markReady, { once: true });
            v.addEventListener('canplay', markReady, { once: true });
            v.addEventListener('loadedmetadata', () => {
              if (v.readyState >= 1) markReady();
            }, { once: true });
            v.addEventListener('playing', markReady, { once: true });
          }

          v.addEventListener('error', () => {
            console.warn(`[TRIARC Films] Video failed to load: ${v.dataset.src || v.src}`);
          }, { once: true });

          v.load();
        } else if (v.src) {
          if (v.readyState >= 2) {
            markReady();
          }
        }

        if (!tile.classList.contains('ready') && !tile._safetyTimer) {
          tile._safetyTimer = setTimeout(() => {
            if (!tile.classList.contains('ready') && v.src) {
              if (v.readyState === 0) {
                v.load();
                setTimeout(() => {
                  if (!tile.classList.contains('ready')) {
                    markReady();
                  }
                }, 1500);
              } else if (v.readyState >= 1) {
                markReady();
              }
            }
          }, 3000);
        }
      } else {
        if (tile._safetyTimer) {
          clearTimeout(tile._safetyTimer);
          tile._safetyTimer = null;
        }

        if (!v.paused) {
          v.pause();
          if (activeHoverVideo === v) activeHoverVideo = null;
        }

        // Unload video if more than 1.5 screens away
        const rect = tile.getBoundingClientRect();
        const dist = Math.min(Math.abs(rect.top - window.innerHeight), Math.abs(rect.bottom));
        if (dist > window.innerHeight * 1.5 && v.src) {
          v.pause();
          v.removeAttribute('src');
          v.load();
          tile.classList.remove('ready');
        }
      }
    });
  }, { rootMargin: '400px' });

  filmTiles.forEach(tile => videoObserver.observe(tile));

  // 6. Pointer / touch interaction: hover video preview + PLAY cursor (no tilt, no rAF loop)
  const isDesktopPointer = window.matchMedia('(pointer: fine)').matches;
  const filmCursor = document.getElementById('filmCursor');
  let isCursorActive = false;

  const moveCursor = (x, y) => {
    if (!filmCursor) return;
    filmCursor.style.transform = `translate3d(${(x - 34).toFixed(0)}px, ${(y - 34).toFixed(0)}px, 0)`;
  };

  if (isDesktopPointer) {
    window.addEventListener('pointermove', e => {
      if (!isCursorActive || isLbOpen) return;
      moveCursor(e.clientX, e.clientY);
    }, { passive: true });

    filmTiles.forEach(tile => {
      const v = tile.querySelector('video');

      tile.addEventListener('mouseenter', e => {
        if (isLbOpen) return;
        isCursorActive = true;
        if (filmCursor) {
          moveCursor(e.clientX, e.clientY);
          filmCursor.classList.add('active');
        }

        // Debounced hover video preview (120ms), only 1 video plays at a time
        if (v && tile.classList.contains('ready')) {
          if (hoverVideoTimer) clearTimeout(hoverVideoTimer);
          hoverVideoTimer = setTimeout(() => {
            if (activeHoverVideo && activeHoverVideo !== v) {
              activeHoverVideo.pause();
              activeHoverVideo.currentTime = 0;
            }
            activeHoverVideo = v;
            v.play().catch(() => { });
          }, 120);
        }
      });

      tile.addEventListener('mouseleave', () => {
        if (hoverVideoTimer) {
          clearTimeout(hoverVideoTimer);
          hoverVideoTimer = null;
        }
        if (v) {
          v.pause();
          v.currentTime = 0;
          if (activeHoverVideo === v) activeHoverVideo = null;
        }
      });
    });

    filmsGrid.addEventListener('mouseleave', () => {
      isCursorActive = false;
      if (filmCursor) filmCursor.classList.remove('active');
    });
  } else {
    // Touch devices: autoplay muted loops for visible tiles, max 3 at the same time
    const activePlaying = new Set();
    const touchPlayObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const tile = entry.target;
        const v = tile.querySelector('video');
        if (!v) return;

        if (entry.isIntersecting) {
          if (activePlaying.size < 3 && tile.classList.contains('ready')) {
            activePlaying.add(v);
            v.play().catch(() => { });
          }
        } else {
          if (activePlaying.has(v)) {
            activePlaying.delete(v);
            v.pause();
          }
        }
      });
    }, { threshold: 0.5 });

    filmTiles.forEach(tile => touchPlayObserver.observe(tile));
  }

  // Pause videos and hide the cursor when the Films section leaves the screen
  const sectionVisibilityObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        isCursorActive = false;
        if (filmCursor) filmCursor.classList.remove('active');
        filmTiles.forEach(tile => {
          const v = tile.querySelector('video');
          if (v && !v.paused) v.pause();
        });
        activeHoverVideo = null;
      }
    });
  }, { threshold: 0 });
  sectionVisibilityObserver.observe(workSection);

  // Pause videos when the tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      filmTiles.forEach(tile => {
        const v = tile.querySelector('video');
        if (v && !v.paused) v.pause();
      });
    }
  });

  // =============================================================================
  // Fullscreen Film Lightbox Player
  // =============================================================================
  const lb = document.getElementById('filmLightbox');
  const lbVideo = document.getElementById('lbVideo');
  const lbMedia = document.getElementById('lbMedia');
  const lbTitle = document.getElementById('lbTitle');
  const lbCategory = document.getElementById('lbCategory');
  const lbCounter = document.getElementById('lbCounter');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  function openLightbox(idx) {
    if (!lb || !filmsList.length) return;
    currentLbIndex = (idx + filmsList.length) % filmsList.length;
    const film = filmsList[currentLbIndex];

    // Stop any grid preview and hide the hover cursor while the player is open
    if (activeHoverVideo) {
      activeHoverVideo.pause();
      activeHoverVideo = null;
    }
    isCursorActive = false;
    if (filmCursor) filmCursor.classList.remove('active');

    if (lbVideo) {
      lbVideo.src = film.src;
      lbVideo.currentTime = 0;
      lbVideo.muted = false;
      lbVideo.play().catch(() => { });
    }

    if (lbTitle) lbTitle.textContent = `Film ${String(currentLbIndex + 1).padStart(2, '0')}`;
    if (lbCategory) lbCategory.textContent = film.category;
    if (lbCounter) lbCounter.textContent = `${String(currentLbIndex + 1).padStart(2, '0')} / ${String(filmsList.length).padStart(2, '0')}`;

    if (lbMedia) {
      const isPortrait = film.r < 0.95 || film.orientation === 'portrait';
      lbMedia.classList.toggle('portrait', isPortrait);
      lbMedia.classList.toggle('landscape', !isPortrait);
    }

    lb.classList.add('active');
    lb.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    isLbOpen = true;

    try {
      const targetHash = `#film-${currentLbIndex + 1}`;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, '', targetHash);
      }
    } catch (e) { }

    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lb || !isLbOpen) return;
    if (lbVideo) {
      lbVideo.pause();
      lbVideo.removeAttribute('src');
      lbVideo.load();
    }
    lb.classList.remove('active');
    lb.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    isLbOpen = false;

    try {
      if (window.location.hash && /^#film-\d+$/i.test(window.location.hash)) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch (e) { }
  }

  function nextLightbox() {
    if (!isLbOpen) return;
    openLightbox(currentLbIndex + 1);
  }

  function prevLightbox() {
    if (!isLbOpen) return;
    openLightbox(currentLbIndex - 1);
  }

  // Tile click opens lightbox
  filmsGrid.addEventListener('click', e => {
    const tile = e.target.closest('.tile');
    if (tile) {
      const idx = parseInt(tile.dataset.index, 10);
      if (!isNaN(idx)) openLightbox(idx);
    }
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  const lbBackdrop = document.getElementById('lbBackdrop');
  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
  if (lbNext) lbNext.addEventListener('click', nextLightbox);
  if (lbPrev) lbPrev.addEventListener('click', prevLightbox);

  // Keyboard navigation & Esc to close
  window.addEventListener('keydown', e => {
    if (!isLbOpen) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      nextLightbox();
    } else if (e.key === 'ArrowLeft') {
      prevLightbox();
    } else if (e.key === 'Tab') {
      const focusable = [lbClose, lbPrev, lbNext, lbVideo].filter(Boolean);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Touch swipe on lightbox
  let lbTouchStartX = 0;
  let lbTouchStartY = 0;
  if (lb) {
    lb.addEventListener('touchstart', e => {
      if (e.changedTouches && e.changedTouches[0]) {
        lbTouchStartX = e.changedTouches[0].screenX;
        lbTouchStartY = e.changedTouches[0].screenY;
      }
    }, { passive: true });

    lb.addEventListener('touchend', e => {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].screenX - lbTouchStartX;
      const dy = e.changedTouches[0].screenY - lbTouchStartY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
        if (dx < 0) nextLightbox();
        else prevLightbox();
      } else if (dy > 70 && Math.abs(dy) > Math.abs(dx)) {
        closeLightbox();
      }
    }, { passive: true });
  }

  // Lightbox URL hash navigation (#film-1 ...)
  function checkHashForFilm() {
    const match = window.location.hash.match(/^#film-(\d+)$/i);
    if (match) {
      const filmNum = parseInt(match[1], 10);
      if (filmNum >= 1 && filmNum <= filmsList.length) {
        if (!isLbOpen || currentLbIndex !== filmNum - 1) {
          openLightbox(filmNum - 1);
        }
      }
    } else if (isLbOpen) {
      closeLightbox();
    }
  }
  window.addEventListener('hashchange', checkHashForFilm);
  setTimeout(checkHashForFilm, 200);
})();

// =============================================================================
// TEAM SECTION ANIMATION & INTERACTIONS (#team)
// =============================================================================
(() => {
  const teamSection = document.getElementById('team');
  const teamCards = document.querySelectorAll('.team-card');
  const teamGrid = document.querySelector('.team-grid');
  if (!teamCards.length) return;

  // Read more / Show less toggle for descriptions
  const readMoreBtns = document.querySelectorAll('.team-read-more');
  readMoreBtns.forEach(btn => {
    const card = btn.closest('.team-card');
    const desc = card ? card.querySelector('.team-desc') : null;
    if (!desc) return;
    btn.addEventListener('click', () => {
      const isExpanded = desc.classList.toggle('expanded');
      btn.textContent = isExpanded ? 'Show less' : 'Read more';
      btn.setAttribute('aria-expanded', isExpanded);
    });
  });

  if (isReducedMotion) {
    teamCards.forEach(c => c.classList.add('in'));
    return;
  }

  let animated = false;
  const triggerTeamAnimation = () => {
    if (animated) return;
    animated = true;
    teamCards.forEach((card, index) => {
      card.style.willChange = 'transform, opacity';
      setTimeout(() => {
        card.classList.add('in');
        setTimeout(() => {
          card.style.willChange = 'auto';
          if (!isReducedMotion) {
            card.classList.add('float-active');
          }
        }, 1200);
      }, index * 120);
    });
  };

  const teamObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        triggerTeamAnimation();
        teamObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });

  if (teamSection) {
    teamObserver.observe(teamSection);

    // Fallback safety net: if still hidden after 1.2s in view
    let inViewTimer = null;
    const fallbackObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          if (!inViewTimer) {
            inViewTimer = setTimeout(() => {
              triggerTeamAnimation();
              fallbackObserver.disconnect();
            }, 1200);
          }
        }
      });
    }, { threshold: 0.1 });
    fallbackObserver.observe(teamSection);

    // Pause idle float when section is off-screen
    const idleObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (teamGrid) {
          teamGrid.classList.toggle('idle-paused', !entry.isIntersecting);
        }
      });
    }, { threshold: 0.05 });
    idleObserver.observe(teamSection);
  } else {
    triggerTeamAnimation();
  }

  // Soft 3D tilt on desktop pointer devices
  const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isDesktopPointer && !isReducedMotion) {
    teamCards.forEach(card => {
      const inner = card.querySelector('.team-card-inner');
      if (!inner) return;

      let rect = null;
      let rafId = null;
      let mouseX = 0, mouseY = 0;

      card.addEventListener('mouseenter', () => {
        rect = card.getBoundingClientRect();
        card.classList.remove('float-active');
      });

      card.addEventListener('mousemove', e => {
        if (!rect) rect = card.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;

        if (!rafId) {
          rafId = requestAnimationFrame(() => {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((mouseY - centerY) / centerY) * -5;
            const rotateY = ((mouseX - centerX) / centerX) * 5;
            inner.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
            rafId = null;
          });
        }
      });

      card.addEventListener('mouseleave', () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        inner.style.transition = 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)';
        inner.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
        setTimeout(() => {
          inner.style.transition = '';
          card.classList.add('float-active');
        }, 400);
        rect = null;
      });
    });
  }
})();

// =============================================================================
// CONTACT SECTION - COPY INTERACTION (#contact)
// =============================================================================
(() => {
  const contactSection = document.getElementById('contact');
  if (!contactSection) return;

  contactSection.addEventListener('click', async (e) => {
    const btn = e.target.closest('.contact-copy-btn');
    if (!btn) return;

    const textToCopy = btn.getAttribute('data-copy') || btn.getAttribute('data-email') || btn.dataset.copy || btn.dataset.email;
    if (!textToCopy) return;

    const setCopied = () => {
      btn.textContent = 'Copied';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('copied');
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(textToCopy);
        setCopied();
        return;
      } catch (err) {
        // Fallback below
      }
    }

    // Fallback for older browsers / non-secure contexts
    try {
      const ta = document.createElement('textarea');
      ta.value = textToCopy;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied();
    } catch (err) {
      console.error('Copy failed:', err);
    }
  });
})();