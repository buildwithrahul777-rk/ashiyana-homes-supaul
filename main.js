/* Ashiyana Homes — 3D Scroll-Film & Services Engine */
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WA_NUM = "919608341991";

  const SERVICES = [
    {
      badge: "01 · Planning",
      title: "2D House Plan (नक्शा)",
      img: "assets/plans.jpg",
      short: "Vastu-aligned practical room planning designed for your exact plot size and airflow.",
      desc: "Detailed architectural 2D floor plans crafted by Er. Rupesh Kumar (B.Tech Civil) so every square foot works smoothly for your family — kitchen placement, parking, natural light, and stair placement optimized before construction begins."
    },
    {
      badge: "02 · Visual Design",
      title: "3D Elevation & Design",
      img: "assets/elevation.jpg",
      short: "Modern photorealistic front elevations so you see your dream home before spending.",
      desc: "High-impact contemporary front and corner elevations blending warm lighting, clean massing, wood louvers, and durable exterior finishes suited for Supaul, Saharsa, and Madhepura."
    },
    {
      badge: "03 · Turnkey Build",
      title: "Construction (भवन निर्माण)",
      img: "assets/construction.jpg",
      short: "Strong, supervised RCC construction with transparent deals and on-time delivery.",
      desc: "End-to-end civil construction overseen by a qualified B.Tech Civil Engineer — strict material quality checks, clear stage-wise milestones, and zero hidden cost surprises."
    },
    {
      badge: "04 · Interiors",
      title: "Interior Design",
      img: "assets/interior.jpg",
      short: "Warm, functional modern interiors tailored for comfortable everyday family living.",
      desc: "Complete living, kitchen, ceiling, and lighting interior direction balancing modern aesthetics with easy maintenance and long-lasting materials."
    },
    {
      badge: "05 · Guidance",
      title: "Home Consultation",
      img: "assets/hero.jpg",
      short: "Honest budget, structure & layout advice before you invest in building.",
      desc: "Sit down directly with Er. Rupesh Kumar near Shree Anant Prerna Hospital, Supaul to plan budgets, structural safety, and phased building strategies with complete clarity."
    },
    {
      badge: "NEW · Land",
      isNew: true,
      title: "Jameen Uplabdh Karane",
      img: "assets/plot.jpg",
      short: "Verified residential plot assistance across Supaul, Saharsa & Madhepura.",
      desc: "Looking for the right plot to build your future home? Ashiyana Homes now helps families discover suitable residential land in well-connected neighborhoods across Supaul, Saharsa, and Madhepura."
    }
  ];

  // Preloader
  const loader = document.getElementById("loader");
  const loadbar = document.getElementById("loadbar");
  const imgs = [...document.querySelectorAll(".film-layer img")];
  let loaded = 0;
  const doneLoad = () => { if (loadbar) loadbar.style.width = "100%"; loader?.classList.add("done"); };
  imgs.forEach((im) => {
    const ok = () => { loaded++; if (loadbar) loadbar.style.width = `${Math.round((loaded / imgs.length) * 100)}%`; if (loaded >= 2) setTimeout(doneLoad, 160); };
    if (im.complete) ok(); else { im.addEventListener("load", ok, { once: true }); im.addEventListener("error", ok, { once: true }); }
  });
  setTimeout(doneLoad, 1800);

  // Scroll Film
  const track = document.getElementById("track");
  const layers = [...document.querySelectorAll(".film-layer")];
  const captions = [...document.querySelectorAll(".caption")];
  const nav = document.getElementById("brandnav");
  const cue = document.getElementById("scroll-cue");
  const exitFade = document.querySelector(".film-exit-fade");
  const rail = document.getElementById("filmRail");
  const railFill = document.getElementById("railFill");
  const railNum = document.getElementById("railNum");
  const railDots = [...document.querySelectorAll(".rail-dots li")];
  const mobileBar = document.getElementById("mobileBar");
  const mobileDock = document.getElementById("mobileDock");

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smoothstep = (e0, e1, x) => { const t = clamp((x - e0) / Math.max(0.0001, e1 - e0)); return t * t * (3 - 2 * t); };
  const progress = () => { const m = (track?.offsetHeight || 0) - window.innerHeight; return m > 0 ? clamp(window.scrollY / m) : 1; };
  const baseT = (el) => el.classList.contains("cap-center") ? "translate(-50%, -50%)" : "translateY(-50%)";

  function render(p) {
    layers.forEach((l, i) => {
      const s = +l.dataset.start, e = +l.dataset.end;
      const fi = i === 0 ? 1 : smoothstep(s, s + 0.08, p);
      const fo = i === layers.length - 1 ? 1 : 1 - smoothstep(e - 0.08, e, p);
      const op = clamp(fi * fo);
      l.style.opacity = op.toFixed(4);
      l.style.zIndex = op > 0.01 ? String(i + 1) : "0";
      const im = l.querySelector("img");
      if (im && !reduced) {
        const loc = clamp((p - s) / Math.max(0.01, e - s));
        const sc = i % 2 === 0 ? 1.02 + loc * 0.12 : 1.14 - loc * 0.09;
        const ry = (i % 2 === 0 ? -1 : 1) * (loc - 0.5) * 4.2;
        const rx = (loc - 0.5) * -2.0;
        const tx = (i % 2 === 0 ? 0.8 : -0.8) * (loc - 0.5) * 2.4;
        im.style.transform = `translate3d(${tx.toFixed(2)}%, ${((loc - 0.5) * -2.4).toFixed(2)}%, 0) scale(${sc.toFixed(4)}) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
      }
    });

    captions.forEach((el) => {
      const tIn = +el.dataset.in, tHold = +el.dataset.hold, tOut = +el.dataset.out;
      let op = 0;
      if (p >= tIn && p <= tOut) {
        op = clamp(smoothstep(tIn, tIn + Math.max((tHold - tIn) * 0.7, 0.025), p) * (1 - smoothstep(tOut - Math.max((tOut - tHold) * 0.7, 0.025), tOut, p)));
      }
      el.style.opacity = op.toFixed(3);
      el.style.visibility = op > 0.01 ? "visible" : "hidden";
      el.style.transform = `${baseT(el)} translateY(${reduced ? 0 : ((p - tHold) * -48).toFixed(1)}px) scale(${reduced ? 1 : (0.96 + op * 0.04).toFixed(3)})`;
    });

    const maxF = (track?.offsetHeight || 0) - window.innerHeight;
    const past = window.scrollY > maxF * 0.94;
    nav?.classList.toggle("solid", window.scrollY > 40);
    cue && (cue.style.opacity = p < 0.04 ? "1" : "0");
    exitFade && (exitFade.style.opacity = smoothstep(0.91, 1.0, p).toFixed(3));
    mobileBar && (mobileBar.style.width = `${(p * 100).toFixed(1)}%`);
    mobileDock?.classList.toggle("show", window.scrollY > window.innerHeight * 0.55);
    if (rail && railFill && railNum) {
      rail.classList.toggle("hide", past);
      railFill.style.height = `${(p * 100).toFixed(1)}%`;
      const idx = Math.min(5, Math.floor(p * 6));
      railNum.textContent = String(idx + 1).padStart(2, "0");
      railDots.forEach((d, k) => d.classList.toggle("active", k === idx));
    }
  }

  let tp = progress(), sp = tp, lt = performance.now();
  const loop = (now) => {
    const dt = Math.min((now - lt) / 1000, 0.25) || 0.016; lt = now;
    tp = progress();
    sp = reduced ? tp : sp + (tp - sp) * (1 - Math.exp(-dt * 11));
    if (Math.abs(tp - sp) < 0.0004) sp = tp;
    render(sp);
    requestAnimationFrame(loop);
  };
  render(sp); requestAnimationFrame(loop);
  railDots.forEach((d) => d.addEventListener("click", () => window.scrollTo({ top: +d.dataset.goto * (track.offsetHeight - window.innerHeight), behavior: "smooth" })));

  // Ambient dust
  const dust = document.getElementById("dustCanvas");
  if (dust && !reduced) {
    const ctx = dust.getContext("2d"); let pts = [];
    const rs = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dust.width = Math.round(dust.clientWidth * dpr); dust.height = Math.round(dust.clientHeight * dpr);
      pts = Array.from({ length: 24 }, () => ({ x: Math.random() * dust.width, y: Math.random() * dust.height, r: (Math.random() * 1.6 + 0.6) * dpr, vy: -(Math.random() * 0.2 + 0.05) * dpr, vx: (Math.random() - 0.5) * 0.08 * dpr, a: Math.random() * 0.35 + 0.08 }));
    };
    rs(); window.addEventListener("resize", rs);
    const draw = () => {
      ctx.clearRect(0, 0, dust.width, dust.height);
      for (const q of pts) { q.x += q.vx; q.y += q.vy; if (q.y < -8) { q.y = dust.height + 8; q.x = Math.random() * dust.width; } ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(255,177,115,${q.a.toFixed(3)})`; ctx.fill(); }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  // Render 6 Service Cards
  const grid = document.getElementById("svcGrid");
  grid.innerHTML = SERVICES.map((s, i) => {
    const wa = encodeURIComponent(`Namaste Er. Rupesh Kumar ji, mujhe ${s.title} ke baare me jaankari aur estimate chahiye.`);
    return `
      <article class="svc-card" data-idx="${i}" data-reveal>
        <div class="svc-media">
          <img src="${s.img}" alt="${s.title}" loading="lazy">
          <span class="svc-badge ${s.isNew ? "svc-new" : ""}">${s.badge}</span>
        </div>
        <div class="svc-body">
          <h3>${s.title}</h3>
          <p>${s.short}</p>
          <div class="svc-foot">
            <span class="svc-detail">Details →</span>
            <a class="svc-wa" href="https://wa.me/${WA_NUM}?text=${wa}" target="_blank" rel="noopener" onclick="event.stopPropagation()">WhatsApp</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  if (!reduced && window.matchMedia("(hover: hover)").matches) {
    grid.querySelectorAll(".svc-card").forEach((c) => {
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`); c.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        c.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * 7).toFixed(2)}deg) rotateY(${((x - 0.5) * 9).toFixed(2)}deg) translateY(-4px)`;
      });
      c.addEventListener("mouseleave", () => { c.style.transform = ""; });
    });
  }

  // Modal
  const modal = document.getElementById("svcModal");
  const closeM = () => { modal.hidden = true; document.body.style.overflow = ""; };
  grid.querySelectorAll(".svc-card").forEach((card) => card.addEventListener("click", () => {
    const s = SERVICES[+card.dataset.idx];
    document.getElementById("mImg").src = s.img;
    document.getElementById("mImg").alt = s.title;
    document.getElementById("mKicker").textContent = s.badge;
    document.getElementById("mTitle").textContent = s.title;
    document.getElementById("mDesc").textContent = s.desc;
    document.getElementById("mWa").href = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(`Namaste Er. Rupesh Kumar ji, I want to consult about ${s.title}.`)}`;
    modal.hidden = false; document.body.style.overflow = "hidden";
  }));
  document.getElementById("modalClose").addEventListener("click", closeM);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeM(); });

  // Reveals
  const revEls = [...document.querySelectorAll("[data-reveal]")];
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  revEls.forEach((el) => io.observe(el));
  window.addEventListener("scroll", () => revEls.forEach((el) => { if (!el.classList.contains("in")) { const r = el.getBoundingClientRect(); if (r.top < window.innerHeight * 0.95 && r.bottom > 0) el.classList.add("in"); } }), { passive: true });

  // Lightbox
  const lb = document.getElementById("lightbox");
  const closeLB = () => { lb.hidden = true; document.body.style.overflow = ""; };
  document.querySelectorAll(".g-item").forEach((b) => b.addEventListener("click", () => {
    document.getElementById("lbImg").src = b.dataset.full; document.getElementById("lbCap").textContent = b.dataset.cap;
    lb.hidden = false; document.body.style.overflow = "hidden";
  }));
  document.getElementById("lbClose").addEventListener("click", closeLB);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (!modal.hidden) closeM(); if (!lb.hidden) closeLB(); } });

  // Consultation Form
  document.getElementById("consultForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("aName").value.trim();
    const msg = document.getElementById("aMsg");
    if (name.length < 2) { msg.className = "form-msg"; msg.textContent = "Kripya apna naam likhein."; return; }
    const city = document.getElementById("aCity").value;
    const svc = document.getElementById("aSvc").value;
    const size = document.getElementById("aSize").value.trim();
    const text = `Namaste Er. Rupesh Kumar ji (Ashiyana Homes),\n• Naam: ${name}\n• Shehar: ${city}\n• Service: ${svc}${size ? `\n• Plot Size: ${size}` : ""}\nPlease call/reply with details.`;
    msg.className = "form-msg ok"; msg.textContent = "Opening WhatsApp with your consultation brief…";
    window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
})();
