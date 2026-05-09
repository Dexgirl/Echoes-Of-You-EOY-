/* =====================================================
   Echoes of You — Application
   -----------------------------------------------------
   Hand-rolled vanilla JS. Organized by concern:
     1. Constants & State
     2. Hero (starfield, orbs, typing)
     3. Reveal animations
     4. Create form (moods, polaroid, dropzone, voice, lock)
     5. Sealing animation
     6. Gallery (render + filter)
     7. Modal (with mood-based environmental FX)
     8. Timeline (3D scrubber)
     9. Toast
    10. Bootstrap
   ===================================================== */

(() => {
  'use strict';

  // ============================================================
  // 1. CONSTANTS & STATE
  // ============================================================

  const STORAGE_KEY = 'echoes_of_you_v1';

  const MOODS = [
    {
      id: 'joy',
      label: 'Joy',
      color: '#f4b87c',
      // Sun with rays
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
      </svg>`,
    },
    {
      id: 'melancholy',
      label: 'Melancholy',
      color: '#5fbcc9',
      // Cloud with raindrop
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M7 14a4 4 0 110-8 5 5 0 019.58 1.5A3.5 3.5 0 0117 14H7z"/>
        <path d="M9 17l-1 3M13 17l-1 3M17 17l-1 3"/>
      </svg>`,
    },
    {
      id: 'wonder',
      label: 'Wonder',
      color: '#bfa8dd',
      // Sparkle / star
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z"/>
        <path d="M19 16l.7 1.8L21 18l-1.3.7L19 20l-.7-1.3L17 18l1.3-.7L19 16z"/>
      </svg>`,
    },
    {
      id: 'love',
      label: 'Love',
      color: '#f5c2c5',
      // Heart with shimmer
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>`,
    },
    {
      id: 'nostalgia',
      label: 'Nostalgia',
      color: '#d4915c',
      // Vintage spiral / film
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9"/>
        <circle cx="12" cy="12" r="5"/>
        <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>
      </svg>`,
    },
    {
      id: 'hope',
      label: 'Hope',
      color: '#9bdcaf',
      // Flower bud
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22V12"/>
        <path d="M12 12c0-3 2-5 5-5-1 3-2 5-5 5z"/>
        <path d="M12 12c0-3-2-5-5-5 1 3 2 5 5 5z"/>
        <path d="M12 8c0-2 1-4 3-4 0 2-1 4-3 4z"/>
      </svg>`,
    },
  ];

  // Pre-seed sample memories so the gallery isn't empty on first visit.
  // Beautiful Unsplash images, each tied to a mood.
  const SAMPLE_MEMORIES = [
    {
      id: 'sample-1',
      title: 'The morning the light forgave us',
      body: "Coffee was cold. The window was cracked just enough that the curtain breathed. You were laughing at something on your phone and I realized I had been afraid for nothing.",
      mood: 'joy',
      date: '2024-04-12',
      image: 'https://images.unsplash.com/photo-1513001900722-370f803f498d?w=900&q=80',
      audio: null,
      lockUntil: null,
      createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
    },
    {
      id: 'sample-2',
      title: 'Last train, somewhere outside Kyoto',
      body: 'The conductor bowed to an empty car. Rice paddies passed like memories, then the city, then nothing at all. I have never felt so quietly held by a place.',
      mood: 'nostalgia',
      date: '2023-11-03',
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=900&q=80',
      audio: null,
      lockUntil: null,
      createdAt: Date.now() - 200 * 24 * 60 * 60 * 1000,
    },
    {
      id: 'sample-3',
      title: 'Saying it for the first time',
      body: 'We were three blocks from your apartment and a streetlight flickered as if it knew. You stopped walking. I forgot the words I had practiced. The ones that came were better.',
      mood: 'love',
      date: '2024-07-21',
      image: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=900&q=80',
      audio: null,
      lockUntil: null,
      createdAt: Date.now() - 12 * 24 * 60 * 60 * 1000,
    },
    {
      id: 'sample-4',
      title: 'A phone call I almost missed',
      body: 'Grandma called on a Tuesday. She told me a story I had heard a hundred times and I let her tell it again. I am so glad I did.',
      mood: 'melancholy',
      date: '2023-09-18',
      image: null,
      audio: null,
      lockUntil: null,
      createdAt: Date.now() - 240 * 24 * 60 * 60 * 1000,
    },
    {
      id: 'sample-5',
      title: 'Aurora over Tromsø',
      body: 'Green ribbons the sky was casually wearing. We didn\'t speak for forty minutes. It felt rude to interrupt.',
      mood: 'wonder',
      date: '2024-02-08',
      image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&q=80',
      audio: null,
      lockUntil: null,
      createdAt: Date.now() - 90 * 24 * 60 * 60 * 1000,
    },
    {
      id: 'sample-6',
      title: 'Notes for the version of me on the other side',
      body: 'You did the thing. I knew you would. I am proud of us in a way that feels embarrassing to write down, but I am writing it anyway.',
      mood: 'hope',
      date: '2026-12-31',
      image: null,
      audio: null,
      lockUntil: '2027-01-01',
      createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
    },
  ];

  // Application state
  const state = {
    memories: [],
    selectedMood: null,
    selectedFilter: 'all',
    pendingImage: null, // base64 string
    pendingAudio: null, // base64 string
    timeRangeValue: 100,
  };

  // Utilities
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const moodById = (id) => MOODS.find((m) => m.id === id);

  function loadMemories() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Could not load memories', e);
    }
    return [...SAMPLE_MEMORIES];
  }

  function saveMemories() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.memories));
    } catch (e) {
      console.warn('Could not save memories', e);
      toast('Memory storage is full. Try removing some images.');
    }
  }

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  // ============================================================
  // 2. HERO — STARFIELD, ORBS, TYPING
  // ============================================================

  function initStarfield() {
    const canvas = $('#starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);

      // Density based on viewport area
      const count = Math.floor((window.innerWidth * window.innerHeight) / 6000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.2 + 0.2,
        a: Math.random() * 0.7 + 0.1,
        twinkle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.001 + 0.0005,
      }));
    }

    function draw(t) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      stars.forEach((s) => {
        s.twinkle += s.speed * 16;
        const alpha = s.a * (0.5 + 0.5 * Math.sin(s.twinkle));
        ctx.beginPath();
        ctx.fillStyle = `rgba(245, 230, 211, ${alpha})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }

  function initOrbs() {
    const canvas = $('#orbs');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let orbs = [];
    const mouse = { x: -9999, y: -9999, active: false };

    // Palettes keyed by theme — swapped via window.setOrbPalette(themeName)
    const palettes = {
      navy: [
        { core: 'rgba(124, 180, 255, %a)', glow: 'rgba(124, 180, 255, 0)' },
        { core: 'rgba(94, 224, 214, %a)',  glow: 'rgba(94, 224, 214, 0)' },
        { core: 'rgba(169, 182, 255, %a)', glow: 'rgba(169, 182, 255, 0)' },
        { core: 'rgba(168, 212, 236, %a)', glow: 'rgba(168, 212, 236, 0)' },
        { core: 'rgba(74, 142, 255, %a)',  glow: 'rgba(74, 142, 255, 0)' },
      ],
      orange: [
        { core: 'rgba(255, 179, 128, %a)', glow: 'rgba(255, 179, 128, 0)' },
        { core: 'rgba(255, 168, 108, %a)', glow: 'rgba(255, 168, 108, 0)' },
        { core: 'rgba(255, 203, 176, %a)', glow: 'rgba(255, 203, 176, 0)' },
        { core: 'rgba(255, 138, 76, %a)',  glow: 'rgba(255, 138, 76, 0)' },
        { core: 'rgba(255, 153, 102, %a)', glow: 'rgba(255, 153, 102, 0)' },
      ],
      green: [
        { core: 'rgba(94, 212, 154, %a)',  glow: 'rgba(94, 212, 154, 0)' },
        { core: 'rgba(138, 235, 178, %a)', glow: 'rgba(138, 235, 178, 0)' },
        { core: 'rgba(168, 230, 196, %a)', glow: 'rgba(168, 230, 196, 0)' },
        { core: 'rgba(122, 212, 156, %a)', glow: 'rgba(122, 212, 156, 0)' },
        { core: 'rgba(76, 175, 111, %a)',  glow: 'rgba(76, 175, 111, 0)' },
      ],
      purple: [
        { core: 'rgba(197, 144, 255, %a)', glow: 'rgba(197, 144, 255, 0)' },
        { core: 'rgba(217, 179, 255, %a)', glow: 'rgba(217, 179, 255, 0)' },
        { core: 'rgba(255, 108, 180, %a)', glow: 'rgba(255, 108, 180, 0)' },
        { core: 'rgba(176, 112, 224, %a)', glow: 'rgba(176, 112, 224, 0)' },
        { core: 'rgba(255, 163, 212, %a)', glow: 'rgba(255, 163, 212, 0)' },
      ],
    };
    let currentPalette = palettes.navy;

    // Attractor — orbs gently drift toward the active CTA's center.
    // Updated by the page system whenever the active page changes.
    const attractor = { x: null, y: null, strength: 0 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);

      const count = window.innerWidth < 640 ? 9 : 16;
      orbs = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        baseR: Math.random() * 60 + 40,
        phase: Math.random() * Math.PI * 2,
        paletteIdx: i % 5,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      orbs.forEach((o) => {
        // Gentle drift
        o.x += o.vx;
        o.y += o.vy;
        o.phase += 0.008;

        // CTA attractor — soft pull toward the magnet point
        if (attractor.x !== null && attractor.strength > 0) {
          const dx = attractor.x - o.x;
          const dy = attractor.y - o.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          // Influence falls off after 600px so attractor doesn't suck everything in tight
          const reach = 700;
          if (dist < reach && dist > 60) {
            const pull = attractor.strength * (1 - dist / reach) * 0.05;
            o.x += (dx / dist) * pull;
            o.y += (dy / dist) * pull;
          }
        }

        // Wrap around edges
        const margin = 100;
        if (o.x < -margin) o.x = window.innerWidth + margin;
        if (o.x > window.innerWidth + margin) o.x = -margin;
        if (o.y < -margin) o.y = window.innerHeight + margin;
        if (o.y > window.innerHeight + margin) o.y = -margin;

        // Mouse repulsion
        if (mouse.active) {
          const dx = o.x - mouse.x;
          const dy = o.y - mouse.y;
          const dist2 = dx * dx + dy * dy;
          const radius = 200;
          if (dist2 < radius * radius) {
            const dist = Math.sqrt(dist2) || 1;
            const force = (1 - dist / radius) * 1.2;
            o.x += (dx / dist) * force;
            o.y += (dy / dist) * force;
          }
        }

        const r = o.baseR * (0.85 + Math.sin(o.phase) * 0.15);
        const color = currentPalette[o.paletteIdx % currentPalette.length];

        // Outer halo
        const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, r);
        grad.addColorStop(0,    color.core.replace('%a', '0.55'));
        grad.addColorStop(0.4,  color.core.replace('%a', '0.20'));
        grad.addColorStop(1,    color.glow);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(o.x, o.y, r, 0, Math.PI * 2);
        ctx.fill();

        // Inner bright core
        const innerGrad = ctx.createRadialGradient(o.x - r * 0.2, o.y - r * 0.2, 0, o.x, o.y, r * 0.4);
        innerGrad.addColorStop(0, color.core.replace('%a', '0.7'));
        innerGrad.addColorStop(1, color.core.replace('%a', '0'));
        ctx.fillStyle = innerGrad;
        ctx.beginPath();
        ctx.arc(o.x, o.y, r * 0.4, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    // Public hooks for the page system
    window.setOrbPalette = (themeName) => {
      if (palettes[themeName]) currentPalette = palettes[themeName];
    };
    window.setOrbAttractor = (x, y, strength = 1) => {
      attractor.x = x;
      attractor.y = y;
      attractor.strength = strength;
    };
    // Briefly amplify the attractor so orbs swarm toward the CTA on transitions
    window.surgeAttractor = () => {
      const baseStrength = attractor.strength || 1;
      attractor.strength = baseStrength * 4;
      setTimeout(() => { attractor.strength = baseStrength; }, 900);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    });
    window.addEventListener('mouseleave', () => { mouse.active = false; });
    window.addEventListener('touchmove', (e) => {
      if (e.touches[0]) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.active = true;
      }
    }, { passive: true });
    requestAnimationFrame(draw);
  }

  function initTyping() {
    const el = $('#typed-line');
    if (!el) return;
    const phrases = [
      'that stay yours',
      'that outlive feeds',
      'that wait patiently',
      'that find you back',
    ];
    let idx = 0;

    async function typeOut(text) {
      el.textContent = '';
      for (let i = 0; i < text.length; i++) {
        el.textContent += text[i];
        await new Promise((r) => setTimeout(r, 60 + Math.random() * 40));
      }
    }

    async function deleteOut(text) {
      for (let i = text.length; i > 0; i--) {
        el.textContent = text.slice(0, i - 1);
        await new Promise((r) => setTimeout(r, 35));
      }
    }

    async function loop() {
      // Wait a beat before starting (let other reveals run)
      await new Promise((r) => setTimeout(r, 1800));
      await typeOut(phrases[0]);
      while (true) {
        await new Promise((r) => setTimeout(r, 3500));
        const next = phrases[(++idx) % phrases.length];
        await deleteOut(el.textContent);
        await typeOut(next);
      }
    }

    loop();
  }

  // ============================================================
  // 3. REVEAL ANIMATIONS
  // ============================================================

  function initReveals() {
    // Hero reveals run on load with stagger
    $$('#hero [data-reveal]').forEach((el) => {
      const delay = parseFloat(el.dataset.revealDelay || 0);
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1.4,
        delay,
        ease: 'power3.out',
        startAt: { y: 24 },
      });
    });

    // Section reveals on scroll (intersection observer)
    const targets = $$('h2, .glass-panel, .memory-card, .timeline-stage, .timeline-scrubber, #mood-filter');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }
            );
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((t) => obs.observe(t));
  }

  // ============================================================
  // 4. CREATE FORM
  // ============================================================

  function initMoodGrid() {
    const grid = $('#mood-grid');
    grid.innerHTML = MOODS.map(
      (m) => `
      <button type="button" class="mood-chip" data-mood="${m.id}" aria-pressed="false" style="--mood-color: ${m.color};">
        <span class="mood-chip__halo" aria-hidden="true"></span>
        <span class="mood-chip__icon">${m.icon}</span>
        <span class="mood-chip__label">${m.label}</span>
      </button>`
    ).join('');

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.mood-chip');
      if (!btn) return;
      const id = btn.dataset.mood;
      // Toggle
      $$('.mood-chip', grid).forEach((c) => c.setAttribute('aria-pressed', c === btn ? 'true' : 'false'));
      state.selectedMood = id;
    });
  }

  function initFloatingCount() {
    const ta = $('#cap-body');
    const count = $('#body-count');
    const update = () => { count.textContent = `${ta.value.length} / 800`; };
    ta.addEventListener('input', update);
    update();
  }

  function initPolaroid() {
    const dateInput = $('#cap-date');
    const display = $('#polaroid-date-display');
    const caption = $('#polaroid-caption');
    // Default to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    updatePolaroid();

    function updatePolaroid() {
      const v = dateInput.value;
      if (v) {
        const d = new Date(v);
        display.textContent = d.toLocaleDateString('en-US', { day: '2-digit', month: 'short' }).toUpperCase();
        caption.textContent = `— ${d.getFullYear()} —`;
      } else {
        display.textContent = 'Choose a date';
        caption.textContent = '— Tap to select —';
      }
    }
    dateInput.addEventListener('change', updatePolaroid);
  }

  function initLockToggle() {
    const toggle = $('#lock-toggle');
    const lockDate = $('#lock-date');
    const info = $('#lock-info');
    const today = new Date();
    const oneYear = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
    lockDate.min = today.toISOString().split('T')[0];
    lockDate.value = oneYear.toISOString().split('T')[0];

    toggle.addEventListener('change', () => {
      lockDate.disabled = !toggle.checked;
      info.classList.toggle('hidden', !toggle.checked);
    });
  }

  function initDropzone() {
    const dz = $('#dropzone');
    const input = $('#cap-image');
    const empty = $('#dropzone-empty');
    const preview = $('#dropzone-preview');
    const img = $('#dropzone-img');
    const remove = $('#dropzone-remove');

    function setImage(dataUrl) {
      state.pendingImage = dataUrl;
      img.src = dataUrl;
      empty.classList.add('hidden');
      preview.classList.remove('hidden');
    }
    function clearImage() {
      state.pendingImage = null;
      img.src = '';
      input.value = '';
      empty.classList.remove('hidden');
      preview.classList.add('hidden');
    }

    function handleFile(file) {
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        toast('That doesn\'t look like an image.');
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        toast('Image must be under 8MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target.result);
      reader.readAsDataURL(file);
    }

    input.addEventListener('change', (e) => handleFile(e.target.files[0]));
    remove.addEventListener('click', (e) => { e.preventDefault(); clearImage(); });

    // Drag & drop
    ['dragenter', 'dragover'].forEach((ev) =>
      dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add('is-dragover'); })
    );
    ['dragleave', 'drop'].forEach((ev) =>
      dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove('is-dragover'); })
    );
    dz.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleFile(file);
    });
  }

  function initVoiceRecorder() {
    const btn = $('#rec-btn');
    const wave = $('#waveform');
    const wctx = wave.getContext('2d');
    const status = $('#rec-status');
    const time = $('#rec-time');
    const clearBtn = $('#rec-clear');
    const playback = $('#rec-playback');
    const iconMic = $('#rec-icon-mic');
    const iconStop = $('#rec-icon-stop');

    let mediaRec = null;
    let stream = null;
    let chunks = [];
    let audioCtx, analyser, source;
    let drawId, timerId;
    let startedAt = 0;

    function resizeWave() {
      const r = wave.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      wave.width = r.width * dpr;
      wave.height = r.height * dpr;
      wctx.scale(dpr, dpr);
    }
    requestAnimationFrame(resizeWave);
    window.addEventListener('resize', () => { wctx.setTransform(1, 0, 0, 1, 0, 0); resizeWave(); });

    function drawWaveform() {
      const r = wave.getBoundingClientRect();
      wctx.clearRect(0, 0, r.width, r.height);

      if (!analyser) {
        // idle dotted line
        wctx.fillStyle = 'rgba(245, 230, 211, 0.15)';
        const dotCount = 40;
        for (let i = 0; i < dotCount; i++) {
          const x = (i + 0.5) * (r.width / dotCount);
          wctx.beginPath();
          wctx.arc(x, r.height / 2, 1, 0, Math.PI * 2);
          wctx.fill();
        }
        return;
      }

      const buf = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(buf);

      const bars = 48;
      const step = Math.floor(buf.length / bars);
      const barWidth = r.width / bars;

      for (let i = 0; i < bars; i++) {
        const v = buf[i * step] / 255;
        const h = Math.max(2, v * r.height * 0.9);
        const grad = wctx.createLinearGradient(0, 0, 0, r.height);
        grad.addColorStop(0, '#f5c2c5');
        grad.addColorStop(1, '#bfa8dd');
        wctx.fillStyle = grad;
        const x = i * barWidth + 1;
        const y = (r.height - h) / 2;
        wctx.beginPath();
        const w = barWidth - 2;
        const radius = Math.min(w / 2, 2);
        // rounded bar
        wctx.moveTo(x + radius, y);
        wctx.lineTo(x + w - radius, y);
        wctx.quadraticCurveTo(x + w, y, x + w, y + radius);
        wctx.lineTo(x + w, y + h - radius);
        wctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
        wctx.lineTo(x + radius, y + h);
        wctx.quadraticCurveTo(x, y + h, x, y + h - radius);
        wctx.lineTo(x, y + radius);
        wctx.quadraticCurveTo(x, y, x + radius, y);
        wctx.fill();
      }
    }

    function loop() {
      drawWaveform();
      drawId = requestAnimationFrame(loop);
    }
    loop(); // start the idle dotted line loop

    function fmtTime(ms) {
      const s = Math.floor(ms / 1000);
      const m = Math.floor(s / 60);
      const ss = (s % 60).toString().padStart(2, '0');
      return `${m.toString().padStart(2, '0')}:${ss}`;
    }

    async function startRecording() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (err) {
        toast('Microphone access was declined.');
        return;
      }
      chunks = [];
      mediaRec = new MediaRecorder(stream);
      mediaRec.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      mediaRec.onstop = async () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          state.pendingAudio = reader.result;
          playback.src = reader.result;
          playback.classList.remove('hidden');
        };
        reader.readAsDataURL(blob);
        cleanupAudioCtx();
        clearBtn.classList.remove('hidden');
      };

      // Audio analyzer for waveform
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      source = audioCtx.createMediaStreamSource(stream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      mediaRec.start();
      btn.classList.add('is-recording');
      iconMic.classList.add('hidden');
      iconStop.classList.remove('hidden');
      status.textContent = 'Recording…';
      startedAt = Date.now();
      timerId = setInterval(() => { time.textContent = fmtTime(Date.now() - startedAt); }, 100);
    }

    function stopRecording() {
      if (mediaRec && mediaRec.state !== 'inactive') mediaRec.stop();
      if (stream) stream.getTracks().forEach((t) => t.stop());
      btn.classList.remove('is-recording');
      iconMic.classList.remove('hidden');
      iconStop.classList.add('hidden');
      status.textContent = 'Saved';
      clearInterval(timerId);
    }

    function cleanupAudioCtx() {
      analyser = null;
      if (audioCtx && audioCtx.state !== 'closed') audioCtx.close();
    }

    btn.addEventListener('click', () => {
      if (mediaRec && mediaRec.state === 'recording') stopRecording();
      else startRecording();
    });

    clearBtn.addEventListener('click', () => {
      state.pendingAudio = null;
      playback.src = '';
      playback.classList.add('hidden');
      clearBtn.classList.add('hidden');
      status.textContent = 'Tap to record';
      time.textContent = '00:00';
    });
  }

  // ============================================================
  // 5. SEALING ANIMATION + FORM SUBMIT
  // ============================================================

  function playSealAnimation() {
    return new Promise((resolve) => {
      const overlay = $('#seal-overlay');
      const core = $('.seal-overlay__core', overlay);
      const r1 = $('.seal-overlay__ring--1', overlay);
      const r2 = $('.seal-overlay__ring--2', overlay);
      const r3 = $('.seal-overlay__ring--3', overlay);
      const text = $('.seal-overlay__text', overlay);

      overlay.classList.add('is-active');

      const tl = gsap.timeline({
        onComplete: () => {
          overlay.classList.remove('is-active');
          gsap.set([core, r1, r2, r3, text], { clearProps: 'all' });
          resolve();
        },
      });

      tl
        // Core appears
        .fromTo(core, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.8)' })
        // Rings expand outward
        .fromTo([r1, r2, r3],
          { scale: 1, opacity: 0.7 },
          { scale: 8, opacity: 0, duration: 1.4, ease: 'power2.out', stagger: 0.15 },
          0.2
        )
        // Core implodes
        .to(core, { scale: 0.1, opacity: 0, duration: 0.5, ease: 'power3.in' }, 1.4)
        // Text fades in
        .fromTo(text, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 1.6)
        .to(text, { opacity: 0, duration: 0.5, ease: 'power2.in' }, 2.6);
    });
  }

  function initFormSubmit() {
    const form = $('#capsule-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Validate
      const title = $('#cap-title').value.trim();
      const body = $('#cap-body').value.trim();
      const date = $('#cap-date').value;
      const lockEnabled = $('#lock-toggle').checked;
      const lockDate = $('#lock-date').value;

      if (!title) { toast('Please give the memory a name.'); $('#cap-title').focus(); return; }
      if (!body) { toast('Please write something to remember.'); $('#cap-body').focus(); return; }
      if (!state.selectedMood) { toast('Choose a mood for this moment.'); return; }
      if (!date) { toast('Pick a date.'); return; }
      if (lockEnabled && !lockDate) { toast('Pick a date to unlock.'); return; }

      const memory = {
        id: 'mem-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        title,
        body,
        mood: state.selectedMood,
        date,
        image: state.pendingImage,
        audio: state.pendingAudio,
        lockUntil: lockEnabled ? lockDate : null,
        createdAt: Date.now(),
      };

      // Run the sealing animation
      await playSealAnimation();

      // Add to state
      state.memories.unshift(memory);
      saveMemories();
      renderGallery();
      renderTimeline();

      // Reset form
      form.reset();
      state.selectedMood = null;
      state.pendingImage = null;
      state.pendingAudio = null;
      $$('.mood-chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
      $('#dropzone-empty').classList.remove('hidden');
      $('#dropzone-preview').classList.add('hidden');
      $('#rec-clear').classList.add('hidden');
      $('#rec-playback').classList.add('hidden');
      $('#rec-status').textContent = 'Tap to record';
      $('#rec-time').textContent = '00:00';
      $('#lock-info').classList.add('hidden');
      $('#lock-date').disabled = true;
      // Re-init polaroid display to today
      initPolaroid();

      toast('Sealed. Your echo is saved.');
      // Scroll to gallery so user sees the new memory
      setTimeout(() => $('#gallery').scrollIntoView({ behavior: 'smooth' }), 600);
    });
  }

  // ============================================================
  // 6. GALLERY
  // ============================================================

  function renderMoodFilter() {
    const wrap = $('#mood-filter');
    const buttons = [
      `<button type="button" class="mood-pill" data-filter="all" aria-pressed="true">All</button>`,
      ...MOODS.map(
        (m) =>
          `<button type="button" class="mood-pill" data-filter="${m.id}" aria-pressed="false" style="--mood-color: ${m.color};">${m.label}</button>`
      ),
    ];
    wrap.innerHTML = buttons.join('');
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.mood-pill');
      if (!btn) return;
      state.selectedFilter = btn.dataset.filter;
      $$('.mood-pill', wrap).forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      renderGallery();
    });
  }

  function isLocked(memory) {
    if (!memory.lockUntil) return false;
    return new Date(memory.lockUntil).getTime() > Date.now();
  }

  function renderGallery() {
    const grid = $('#memory-grid');
    const empty = $('#gallery-empty');

    let memories = [...state.memories];
    if (state.selectedFilter !== 'all') {
      memories = memories.filter((m) => m.mood === state.selectedFilter);
    }
    // Sort: most recent date first
    memories.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (memories.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');

    grid.innerHTML = memories.map((m) => {
      const mood = moodById(m.mood);
      const locked = isLocked(m);
      const aspect = (Math.random() * 0.4 + 0.85).toFixed(2); // 0.85 - 1.25 for masonry variation
      return `
        <button class="memory-card ${locked ? 'is-locked' : ''}" data-id="${m.id}" style="--card-glow: ${mood.color}; --aspect: ${aspect};">
          ${m.image
            ? `<img class="memory-card__image" src="${m.image}" alt="${escapeHtml(m.title)}" loading="lazy" />`
            : `<div class="memory-card__noimg"><div class="memory-card__noimg-orb"></div></div>`
          }
          <div class="memory-card__overlay"></div>
          <div class="memory-card__content">
            <div class="memory-card__mood">
              <span class="memory-card__mood-dot"></span>${mood.label}
            </div>
            <div class="memory-card__title">${escapeHtml(m.title)}</div>
            <div class="memory-card__date">${formatDate(m.date)}</div>
          </div>
          ${locked ? `
            <div class="memory-card__lock">
              <div style="text-align:center;">
                <svg class="memory-card__lock-icon" viewBox="0 0 24 24" fill="none">
                  <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.4"/>
                  <path d="M8 11V8a4 4 0 018 0v3" stroke="currentColor" stroke-width="1.4"/>
                </svg>
                <div class="memory-card__lock-label">Sealed</div>
              </div>
            </div>` : ''}
        </button>
      `;
    }).join('');

    // Stagger reveal of cards
    gsap.fromTo('.memory-card',
      { opacity: 0, y: 20, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out', stagger: 0.05 }
    );

    // Click handlers
    $$('.memory-card', grid).forEach((card) => {
      card.addEventListener('click', () => openModal(card.dataset.id));
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  // ============================================================
  // 7. MODAL
  // ============================================================

  let countdownTimer = null;

  function openModal(id) {
    const memory = state.memories.find((m) => m.id === id);
    if (!memory) return;
    const mood = moodById(memory.mood);
    const modal = $('#modal');
    const locked = isLocked(memory);

    // Set glow color
    modal.querySelector('.modal__shell').style.setProperty('--modal-glow', `${mood.color}66`);

    // Mood label & date
    $('#modal-mood').textContent = mood.label;
    $('#modal-date').textContent = formatDate(memory.date);

    // Image
    const imgEl = $('#modal-image');
    if (memory.image) {
      imgEl.style.backgroundImage = `url(${memory.image})`;
      imgEl.style.display = '';
    } else {
      // Use a mood-tinted gradient as background
      imgEl.style.backgroundImage = `radial-gradient(circle at 30% 30%, ${mood.color}, transparent 70%), linear-gradient(180deg, ${mood.color}33, var(--c-ink))`;
      imgEl.style.display = '';
    }

    if (locked) {
      // Locked content view
      $('#modal-title').textContent = '— Sealed —';
      $('#modal-text').textContent = '';
      $('#modal-locked').classList.remove('hidden');
      $('#modal-audio-wrap').classList.add('hidden');
      startCountdown(memory.lockUntil);
    } else {
      $('#modal-title').textContent = memory.title;
      $('#modal-text').textContent = memory.body;
      $('#modal-locked').classList.add('hidden');
      if (memory.audio) {
        $('#modal-audio-wrap').classList.remove('hidden');
        $('#modal-audio').src = memory.audio;
      } else {
        $('#modal-audio-wrap').classList.add('hidden');
      }
    }

    // Environmental FX
    spawnModalFX(memory.mood);

    // Set up actions
    $('#modal-share').onclick = () => shareMemory(memory);
    $('#modal-delete').onclick = () => deleteMemory(memory);

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const modal = $('#modal');
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
    $('#modal-fx').innerHTML = '';
    $('#modal-fx').className = 'modal__fx';
    $('#modal-audio').pause();
    $('#modal-audio').src = '';
  }

  function spawnModalFX(moodId) {
    const fx = $('#modal-fx');
    fx.innerHTML = '';
    fx.className = 'modal__fx fx-' + moodId;

    const W = fx.offsetWidth;
    const H = fx.offsetHeight;

    if (moodId === 'melancholy') {
      for (let i = 0; i < 30; i++) {
        const drop = document.createElement('div');
        drop.className = 'fx-rain fx-particle';
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDuration = (1.2 + Math.random() * 1.5) + 's';
        drop.style.animationDelay = Math.random() * 3 + 's';
        fx.appendChild(drop);
      }
    } else if (moodId === 'wonder') {
      for (let i = 0; i < 25; i++) {
        const sp = document.createElement('div');
        sp.className = 'fx-sparkle fx-particle';
        sp.style.left = Math.random() * 100 + '%';
        sp.style.top = Math.random() * 100 + '%';
        sp.style.animationDuration = (2 + Math.random() * 2) + 's';
        sp.style.animationDelay = Math.random() * 3 + 's';
        fx.appendChild(sp);
      }
    } else if (moodId === 'love') {
      for (let i = 0; i < 16; i++) {
        const p = document.createElement('div');
        p.className = 'fx-petal fx-particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (8 + Math.random() * 5) + 's';
        p.style.animationDelay = Math.random() * 8 + 's';
        fx.appendChild(p);
      }
    } else if (moodId === 'nostalgia') {
      for (let i = 0; i < 30; i++) {
        const d = document.createElement('div');
        d.className = 'fx-dust fx-particle';
        d.style.left = Math.random() * 100 + '%';
        d.style.top = -10 + Math.random() * 30 + '%';
        d.style.animationDuration = (10 + Math.random() * 10) + 's';
        d.style.animationDelay = Math.random() * 10 + 's';
        fx.appendChild(d);
      }
    } else if (moodId === 'hope') {
      for (let i = 0; i < 18; i++) {
        const f = document.createElement('div');
        f.className = 'fx-firefly fx-particle';
        f.style.left = Math.random() * 100 + '%';
        f.style.animationDuration = (8 + Math.random() * 6) + 's';
        f.style.animationDelay = Math.random() * 6 + 's';
        fx.appendChild(f);
      }
    }
    // Joy uses pure CSS rays via .fx-joy::before — no DOM particles needed
  }

  function startCountdown(unlockISO) {
    const el = $('#countdown');
    function tick() {
      const now = Date.now();
      const target = new Date(unlockISO).getTime();
      const diff = Math.max(0, target - now);
      if (diff === 0) {
        clearInterval(countdownTimer);
        countdownTimer = null;
        // Re-render gallery so the unlocked card shows fresh
        renderGallery();
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      el.innerHTML = `
        <div class="countdown__unit"><span class="countdown__num">${days}</span><span class="countdown__lbl">days</span></div>
        <div class="countdown__unit"><span class="countdown__num">${hours.toString().padStart(2,'0')}</span><span class="countdown__lbl">hrs</span></div>
        <div class="countdown__unit"><span class="countdown__num">${mins.toString().padStart(2,'0')}</span><span class="countdown__lbl">min</span></div>
        <div class="countdown__unit"><span class="countdown__num">${secs.toString().padStart(2,'0')}</span><span class="countdown__lbl">sec</span></div>
      `;
    }
    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  async function shareMemory(memory) {
    // Build a deep-link with the memory id (note: actual sharing requires hosting,
    // but we still support clipboard copy + Web Share API where available)
    const url = `${location.origin}${location.pathname}#memory=${memory.id}`;
    const shareData = {
      title: `Echoes of You — ${memory.title}`,
      text: 'A memory I sealed:',
      url,
    };
    try {
      if (navigator.share && /mobile|android|iphone/i.test(navigator.userAgent)) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(url);
        toast('Link copied to clipboard.');
      }
    } catch (e) {
      // user cancelled — silent
    }
  }

  function deleteMemory(memory) {
    if (!confirm('Release this memory? It will gently fade.')) return;
    state.memories = state.memories.filter((m) => m.id !== memory.id);
    saveMemories();
    closeModal();
    renderGallery();
    renderTimeline();
    toast('Memory released.');
  }

  function initModal() {
    const modal = $('#modal');
    $$('[data-close]', modal).forEach((el) => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  // ============================================================
  // 8. TIMELINE (3D scrubber)
  // ============================================================

  function renderTimeline() {
    const track = $('#timeline-track');
    const memories = [...state.memories]
      .filter((m) => !isLocked(m))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (memories.length === 0) {
      track.innerHTML = `<div style="color: rgba(245,230,211,0.4); font-style: italic; font-family: 'Instrument Serif', serif; font-size: 22px; position:absolute; left:50%; top:50%; transform: translate(-50%,-50%);">no memories yet</div>`;
      $('#scrubber-label-min').textContent = '—';
      $('#scrubber-label-max').textContent = '—';
      $('#scrubber-date').textContent = '';
      return;
    }

    // Update edge labels
    const first = memories[0];
    const last = memories[memories.length - 1];
    $('#scrubber-label-min').textContent = formatDate(first.date);
    $('#scrubber-label-max').textContent = formatDate(last.date);

    // Build beads
    track.innerHTML = memories.map((m, i) => {
      const mood = moodById(m.mood);
      return `
        <div class="timeline-bead" data-id="${m.id}" data-index="${i}" style="--bead-glow: ${mood.color};">
          ${m.image
            ? `<img class="timeline-bead__img" src="${m.image}" alt="" loading="lazy" />`
            : `<div class="timeline-bead__placeholder"></div>`
          }
          <div class="timeline-bead__label">${formatDate(m.date)}</div>
        </div>
      `;
    }).join('');

    $$('.timeline-bead', track).forEach((bead) => {
      bead.addEventListener('click', () => openModal(bead.dataset.id));
    });

    layoutTimeline(state.timeRangeValue);
  }

  function layoutTimeline(rangeValue) {
    const track = $('#timeline-track');
    const beads = $$('.timeline-bead', track);
    if (beads.length === 0) return;

    const stage = $('.timeline-stage');
    const stageWidth = stage.offsetWidth;
    const pct = rangeValue / 100;

    // Treat beads as a horizontal "filmstrip" that slides;
    // bead at position pct is centered, others recede behind.
    const focusIdx = pct * (beads.length - 1);
    const spacing = Math.min(170, stageWidth / 5); // tighter on small screens

    beads.forEach((bead, i) => {
      const delta = i - focusIdx;
      // 3D transform — beads further from focus push back & shrink
      const x = delta * spacing;
      const z = -Math.abs(delta) * 80;
      const rotY = delta * -8;
      const scale = 1 - Math.min(0.6, Math.abs(delta) * 0.12);
      const opacity = Math.max(0.2, 1 - Math.abs(delta) * 0.22);

      bead.style.transform = `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${rotY}deg) scale(${scale})`;
      bead.style.opacity = opacity;
      bead.style.zIndex = Math.round(100 - Math.abs(delta) * 10);
      bead.style.filter = Math.abs(delta) > 0.5 ? `blur(${Math.min(4, Math.abs(delta) * 1.2)}px)` : 'none';
    });

    // Update scrubber date label
    const memories = [...state.memories].filter((m) => !isLocked(m)).sort((a, b) => new Date(a.date) - new Date(b.date));
    if (memories.length > 0) {
      const idx = Math.min(memories.length - 1, Math.round(focusIdx));
      $('#scrubber-date').textContent = formatDate(memories[idx].date);
    }

    // Fill bar
    $('#scrubber-fill').style.width = pct * 100 + '%';
    $('#scrubber-date').style.left = pct * 100 + '%';
  }

  function initTimelineScrubber() {
    const range = $('#time-range');
    range.addEventListener('input', () => {
      state.timeRangeValue = parseFloat(range.value);
      layoutTimeline(state.timeRangeValue);
    });
    window.addEventListener('resize', () => layoutTimeline(state.timeRangeValue));
  }

  // ============================================================
  // 9. TOAST
  // ============================================================

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3200);
  }

  // ============================================================
  // 9.5  PAGE SYSTEM — 4 floating pages with theme switching,
  //      pinch-on-touch + scroll-snap on desktop, CTA orb attraction
  // ============================================================
  function initPageSystem() {
    const carousel = $('#page-carousel');
    if (!carousel) return;
    const pages = $$('.page');
    const dots = $$('.page-dot');
    const themes = ['navy', 'orange', 'green', 'purple'];
    const hint = $('#gesture-hint');
    let activeIdx = 0;

    // Apply initial state — page 0 starts active
    pages.forEach((p, i) => p.classList.toggle('is-active', i === 0));

    function updateAttractor() {
      const active = pages[activeIdx];
      if (!active) return;
      const cta = active.querySelector('.cta-magnet');
      if (cta && window.setOrbAttractor) {
        const r = cta.getBoundingClientRect();
        window.setOrbAttractor(r.left + r.width / 2, r.top + r.height / 2, 1);
      } else if (window.setOrbAttractor) {
        window.setOrbAttractor(null, null, 0);
      }
    }

    // Scroll-driven detection (desktop): user scrolls/wheels through pages,
    // we detect which one is in view and fire the choreography immediately.
    function detectActiveByScroll() {
      const sT = carousel.scrollTop;
      const probe = sT + window.innerHeight * 0.4;
      let idx = 0;
      for (let i = 0; i < pages.length; i++) {
        if (pages[i].offsetTop <= probe) idx = i;
      }
      if (idx !== activeIdx) applyPageChange(idx, /*alreadyScrolled*/ true);
    }
    let scrollRaf = null;
    carousel.addEventListener(
      'scroll',
      () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          detectActiveByScroll();
          scrollRaf = null;
        });
      },
      { passive: true }
    );
    setTimeout(detectActiveByScroll, 50);

    // Explicit navigation (pinch / dot / keyboard / nav links):
    // animation fires first, then we scroll after a delay so the squeeze plays in-view.
    function navigateToPage(idx) {
      idx = Math.max(0, Math.min(pages.length - 1, idx));
      if (idx === activeIdx) return;
      const target = pages[idx];
      applyPageChange(idx, /*alreadyScrolled*/ false);
      // 240ms delay lets the leaving-squeeze peak in view before scrolling
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 240);
    }

    // Shared choreography — runs the squeeze, orb burst, theme swap.
    // alreadyScrolled=true means the scroll happened already (user-driven scroll),
    // so we don't trigger another scrollIntoView from inside this function.
    function applyPageChange(idx, alreadyScrolled) {
      if (idx === activeIdx) return;
      const previousIdx = activeIdx;
      activeIdx = idx;

      const leaving = pages[previousIdx];
      const entering = pages[idx];

      // Theme + body class swap
      const theme = themes[idx];
      themes.forEach((t) => document.body.classList.remove('theme-' + t));
      document.body.classList.add('theme-' + theme);
      document.body.classList.toggle('last-page', idx === pages.length - 1);

      // Active-state class swaps
      pages.forEach((p, i) => p.classList.toggle('is-active', i === idx));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));

      // Squeeze + float-in animation
      if (leaving && entering) {
        pages.forEach((p) => p.classList.remove('is-leaving', 'is-entering'));
        void leaving.offsetWidth;
        leaving.classList.add('is-leaving');
        entering.classList.add('is-entering');
        setTimeout(() => {
          leaving.classList.remove('is-leaving');
          entering.classList.remove('is-entering');
        }, 1300);

        // Orb canvas flash
        const orbsCanvas = document.getElementById('orbs');
        if (orbsCanvas) {
          orbsCanvas.classList.remove('orbs-burst');
          void orbsCanvas.offsetWidth;
          orbsCanvas.classList.add('orbs-burst');
          setTimeout(() => orbsCanvas.classList.remove('orbs-burst'), 1400);
        }

        // Orb attractor surge — orbs swarm dramatically toward the new CTA
        if (window.surgeAttractor) window.surgeAttractor();
      }

      // Tell orbs to swap palette
      if (window.setOrbPalette) window.setOrbPalette(theme);

      // Aim the attractor toward the new page's CTA
      requestAnimationFrame(updateAttractor);
      // After the smooth scroll/transition completes, re-aim once layout settles
      setTimeout(updateAttractor, 700);
    }

    // setActivePage stays for backward compatibility — funnels into applyPageChange
    function setActivePage(idx) { applyPageChange(idx, true); }

    // Click page dots → navigate to that page (full choreography)
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.goto, 10) || 0;
        navigateToPage(idx);
      });
    });

    // Anchor links navigate via the carousel system
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target && target.classList.contains('page')) {
          e.preventDefault();
          const idx = pages.indexOf(target);
          if (idx >= 0) navigateToPage(idx);
        }
      });
    });

    // Pinch gesture (touch) — pinch-in advances, pinch-out goes back
    let pinchStartDist = null;
    let pinchTriggered = false;
    carousel.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchTriggered = false;
      }
    }, { passive: true });
    carousel.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && pinchStartDist && !pinchTriggered) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const ratio = dist / pinchStartDist;
        if (ratio < 0.7) {
          pinchTriggered = true;
          navigateToPage(activeIdx + 1);
        } else if (ratio > 1.4) {
          pinchTriggered = true;
          navigateToPage(activeIdx - 1);
        }
      }
    }, { passive: true });
    carousel.addEventListener('touchend', () => {
      pinchStartDist = null;
      pinchTriggered = false;
    });

    // Keyboard nav — arrow up/down, page up/down, Home/End
    window.addEventListener('keydown', (e) => {
      // Don't hijack typing in inputs
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        navigateToPage(activeIdx + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        navigateToPage(activeIdx - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        navigateToPage(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        navigateToPage(pages.length - 1);
      }
    });

    // Hide gesture hint after first navigation
    let firstNav = true;
    function dismissHint() {
      if (firstNav && hint) {
        firstNav = false;
        hint.classList.add('is-hidden');
      }
    }
    carousel.addEventListener('scroll', dismissHint, { once: true, passive: true });

    // Re-aim attractor on resize
    window.addEventListener('resize', () => {
      requestAnimationFrame(updateAttractor);
    });

    // Initial attractor aim
    setTimeout(updateAttractor, 600);
  }

  // ============================================================
  // 9.6  SPOTIFY FLOATING WIDGET
  // ============================================================
  function initSpotifyWidget() {
    const widget = $('#spotify-widget');
    const toggle = $('#spotify-toggle');
    const close = $('#spotify-close');
    if (!widget || !toggle) return;

    function open() {
      widget.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      // Stop the pulse once user has interacted
      const pulse = toggle.querySelector('.spotify-toggle__pulse');
      if (pulse) pulse.style.display = 'none';
    }
    function closeIt() {
      widget.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', () => {
      if (widget.classList.contains('is-open')) closeIt();
      else open();
    });
    if (close) close.addEventListener('click', closeIt);

    // Close panel when user clicks outside it
    document.addEventListener('click', (e) => {
      if (widget.classList.contains('is-open') && !widget.contains(e.target)) closeIt();
    });
  }

  // ============================================================
  // 9.7  CTA MAGNETS — mark the primary CTA on each page so the
  //      page system knows where to gravitate the orbs
  // ============================================================
  function initCtaMagnets() {
    // Page 1: hero — "Start your first capsule"
    const heroCta = document.querySelector('#hero .btn-primary');
    if (heroCta) heroCta.classList.add('cta-magnet');

    // Page 2: create — the seal button
    const sealBtn = $('#seal-btn');
    if (sealBtn) sealBtn.classList.add('cta-magnet');

    // Page 3: gallery — the first memory card (or filter row)
    const firstCard = document.querySelector('#gallery .memory-card');
    if (firstCard) firstCard.classList.add('cta-magnet');

    // Page 4: timeline — the scrubber's date label
    const scrubberDate = $('#scrubber-date');
    if (scrubberDate) scrubberDate.classList.add('cta-magnet');
  }

  // ============================================================
  // 10. BOOTSTRAP
  // ============================================================

  function checkDeepLink() {
    // If user followed a #memory=ID link, open that memory
    const m = location.hash.match(/memory=([^&]+)/);
    if (m && m[1]) {
      const memory = state.memories.find((mm) => mm.id === m[1]);
      if (memory) setTimeout(() => openModal(memory.id), 800);
    }
  }

  function init() {
    state.memories = loadMemories();

    initStarfield();
    initOrbs();
    initTyping();
    initReveals();

    initMoodGrid();
    initFloatingCount();
    initPolaroid();
    initLockToggle();
    initDropzone();
    initVoiceRecorder();
    initFormSubmit();

    renderMoodFilter();
    renderGallery();

    initModal();

    renderTimeline();
    initTimelineScrubber();

    initPageSystem();
    initSpotifyWidget();
    initCtaMagnets();

    checkDeepLink();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
