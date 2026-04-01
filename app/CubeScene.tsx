"use client";

import { useEffect, useRef } from "react";

// ─── 6 Projects — one per cube face ─────────────────────────────────────────

const PROJECTS = [
  {
    img: "/newicons.png",
    name: "NEWICONS",
    tag: "01 — Icon Library",
    h2: ["CRAFTING", "CONSISTENCY"],
    body: "2814+ pixel-perfect SVG icons designed to scale. Build production-ready assets in seconds with a Premium Icon Ecosystem built for modern creators.",
    url: "https://newicons.vercel.app/",
    accent: "#ff5c00",
    stats: [
      { num: "2814", label: "Icons" },
      { num: "SVG", label: "Format" },
    ],
  },
  {
    img: "/colorspace.png",
    name: "COLORSPACE",
    tag: "02 — Color Tool",
    h2: ["ULTIMATE", "PALETTES"],
    body: "Generate beautiful, conversion-ready color schemes. Premium design tool for developers and designers who demand visual perfection.",
    url: "https://colorspacenew.vercel.app/",
    accent: "#7c3aed",
    stats: [
      { num: "∞", label: "Palettes" },
      { num: "HEX", label: "Exports" },
    ],
  },
  {
    img: "/colorgen.png",
    name: "COLORGEN",
    tag: "03 — Color Hub",
    h2: ["THE COLOR", "HUB"],
    body: "Explore 798 curated color combinations spanning Pure Pastel, Neo Modern, Vibe Vintage, and Ultra Bold vibes. Pro verified collections.",
    url: "https://colorgen-one.vercel.app/",
    accent: "#00b8d4",
    stats: [
      { num: "798", label: "Combos" },
      { num: "PRO", label: "Verified" },
    ],
  },
  {
    img: "/colorgo.png",
    name: "COLORGO",
    tag: "04 — Color Generator",
    h2: ["HARMONIC", "PROTOCOL"],
    body: "Advanced color harmony generator featuring monochromatic, complementary, triad, and tetrad modes. Color science made visual.",
    url: "https://colorgo.vercel.app/",
    accent: "#ec4899",
    stats: [
      { num: "5", label: "Modes" },
      { num: "360°", label: "Wheel" },
    ],
  },
  {
    img: "/newvebsite.png",
    name: "NEWVEBSITE",
    tag: "05 — Dev Ecosystem",
    h2: ["NEW", "VEBSITE"],
    body: "The ultimate ecosystem for web developers and designers. Ready-to-use templates, source code, SVG icons, color tools, and HTML converters — all in one place.",
    url: "https://newvebsite.vercel.app/",
    accent: "#10b981",
    stats: [
      { num: "4+", label: "Tools" },
      { num: "ALL", label: "In One" },
    ],
  },
  {
    img: "/bricknegotiate.png",
    name: "BRICK NEG.",
    tag: "06 — AI Game",
    h2: ["MASTER THE", "DEAL"],
    body: "Compete against advanced AI sellers in the ultimate high-stakes modular marketplace. Build your deal block by block in this unique negotiation game.",
    url: "https://brick-negotiate.vercel.app/",
    accent: "#f59e0b",
    stats: [
      { num: "AI", label: "Sellers" },
      { num: "100%", label: "Modular" },
    ],
  },
];

const IMAGE_SRCS = PROJECTS.map((p) => p.img);
const IMAGE_ASPECTS = [1, 1, 1, 1, 1, 1];
const FACE_NAMES = PROJECTS.map((p) => p.name);
const N = PROJECTS.length;

function buildStops(n: number) {
  const base = [
    { rx: 90, ry: 0 },
    { rx: 0, ry: 0 },
    { rx: 0, ry: -90 },
    { rx: 0, ry: -180 },
    { rx: 0, ry: -270 },
    { rx: -90, ry: -360 },
  ];
  return base.slice(0, Math.min(n, 6));
}

const STOPS = buildStops(N);

function faceAtStop(i: number) {
  if (i < 6) return i;
  return 1 + ((i - 2) % 4);
}

const easeIO = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// ─── Component ────────────────────────────────────────────────────────────────

export default function CubeScene() {
  const cubeRef = useRef<HTMLDivElement>(null);
  const facesRef = useRef<(HTMLDivElement | null)[]>([]);
  const hudPctRef = useRef<HTMLDivElement>(null);
  const progFillRef = useRef<HTMLDivElement>(null);
  const sceneNameRef = useRef<HTMLDivElement>(null);
  const captionNumRef = useRef<HTMLDivElement>(null);
  const captionNameRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const sceneDotsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const velocityRef = useRef(0);
  const smoothRef = useRef(0);
  const tgtRef = useRef(0);
  const maxScrollRef = useRef(1);
  const sectionTopsRef = useRef<number[]>([]);
  const faceImgIdxRef = useRef<number[]>(new Array(6).fill(-1));
  const lastFaceIdxRef = useRef(-1);
  const anchorAnimRef = useRef<number | null>(null);
  const isAnchorScrollingRef = useRef(false);
  const imagePromises = useRef<Map<string, Promise<HTMLImageElement>>>(new Map());

  const preloadImage = (src: string): Promise<HTMLImageElement> => {
    if (imagePromises.current.has(src)) return imagePromises.current.get(src)!;
    const p = (async () => {
      const img = new Image();
      img.src = src;
      await img.decode().catch(() => {});
      return img;
    })();
    imagePromises.current.set(src, p);
    return p;
  };

  const setFaceImage = async (faceIdx: number, imgIdx: number, force = false) => {
    const mid = window.scrollY + window.innerHeight * 0.5;
    let currentIdx = 0;
    const tops = sectionTopsRef.current;
    for (let i = 0; i < tops.length; i++) {
        if (mid >= tops[i]) currentIdx = i;
    }
    currentIdx = Math.min(currentIdx, N - 1);

    if (!force && faceIdx === faceAtStop(currentIdx)) return;
    if (!force && faceImgIdxRef.current[faceIdx] === imgIdx) return;
    faceImgIdxRef.current[faceIdx] = imgIdx;

    const src = IMAGE_SRCS[imgIdx];
    const face = facesRef.current[faceIdx];
    if (!face) return;

    await preloadImage(src);
    if (faceImgIdxRef.current[faceIdx] !== imgIdx) return;

    let img = face.querySelector("img") as HTMLImageElement | null;
    if (!img) {
      img = new Image();
      face.appendChild(img);
    }
    img.alt = FACE_NAMES[imgIdx] ?? "";
    img.src = src;
    img.style.position = "absolute";
    img.style.inset = "0";
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";
    img.style.objectPosition = "top center";
    img.style.display = "block";
  };

  const buildSectionTops = () => {
    sectionTopsRef.current = sectionsRef.current.map((s) => {
      if (!s) return 0;
      return s.getBoundingClientRect().top + window.scrollY;
    });
  };

  const sectionIndexFromScroll = (y: number): number => {
    const mid = y + window.innerHeight * 0.5;
    let idx = 0;
    const tops = sectionTopsRef.current;
    for (let i = 0; i < tops.length; i++) {
      if (mid >= tops[i]) idx = i;
    }
    return Math.min(idx, N - 1);
  };

  const resize = () => {
    maxScrollRef.current = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    buildSectionTops();
  };

  const applyGlobalTheme = (theme: string) => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
  };

  const stopAnchorAnim = () => {
    if (anchorAnimRef.current) {
      cancelAnimationFrame(anchorAnimRef.current);
      anchorAnimRef.current = null;
    }
    isAnchorScrollingRef.current = false;
  };

  const smoothScrollToY = (targetY: number, duration = 1200) => {
    stopAnchorAnim();
    velocityRef.current = 0;
    isAnchorScrollingRef.current = true;
    const startY = window.scrollY;
    const diff = targetY - startY;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const y = startY + diff * easeInOutCubic(progress);
      window.scrollTo(0, y);
      tgtRef.current = y / maxScrollRef.current;
      smoothRef.current = tgtRef.current;
      if (progress < 1) {
        anchorAnimRef.current = requestAnimationFrame(tick);
      } else {
        anchorAnimRef.current = null;
        isAnchorScrollingRef.current = false;
      }
    };
    anchorAnimRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    IMAGE_SRCS.forEach(preloadImage);
    for (let i = 0; i < N; i++) setFaceImage(i, i, true);

    resize();
    tgtRef.current = maxScrollRef.current > 0 ? window.scrollY / maxScrollRef.current : 0;
    smoothRef.current = tgtRef.current;

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    applyGlobalTheme(mq.matches ? "dark" : "light");
    const handleMqChange = (e: MediaQueryListEvent) => applyGlobalTheme(e.matches ? "dark" : "light");
    mq.addEventListener("change", handleMqChange);

    window.addEventListener("scroll", () => {
      tgtRef.current = Math.max(0, Math.min(1, maxScrollRef.current > 0 ? window.scrollY / maxScrollRef.current : 0));
    }, { passive: true });

    window.addEventListener("wheel", (e: WheelEvent) => {
      e.preventDefault();
      const linePx = 16;
      const pagePx = window.innerHeight * 0.9;
      const delta = e.deltaMode === 1 ? e.deltaY * linePx : e.deltaMode === 2 ? e.deltaY * pagePx : e.deltaY;
      if (Math.abs(delta) < 5) return;
      stopAnchorAnim();
      velocityRef.current += delta;
      velocityRef.current = Math.max(-600, Math.min(600, velocityRef.current));
    }, { passive: false });

    window.addEventListener("resize", () => {
      resize();
      tgtRef.current = maxScrollRef.current > 0 ? window.scrollY / maxScrollRef.current : 0;
      smoothRef.current = tgtRef.current;
    });

    const ro = new ResizeObserver(() => {
      resize();
      tgtRef.current = maxScrollRef.current > 0 ? window.scrollY / maxScrollRef.current : 0;
      smoothRef.current = tgtRef.current;
    });
    ro.observe(document.documentElement);

    const stopAnchor = () => stopAnchorAnim();
    window.addEventListener("touchstart", stopAnchor, { passive: true });
    window.addEventListener("mousedown", stopAnchor, { passive: true });
    window.addEventListener("keydown", stopAnchor);

    document.addEventListener("click", (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#s"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href) return;
      const target = document.querySelector(href) as HTMLElement | null;
      if (!target) return;
      e.preventDefault();
      const idx = sectionsRef.current.indexOf(target);
      const baseY = idx >= 0 ? sectionTopsRef.current[idx] : target.getBoundingClientRect().top + window.scrollY;
      smoothScrollToY(Math.max(0, baseY));
    });

    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    }), { threshold: 0.1, rootMargin: "40px" });
    document.querySelectorAll(".tag, h1, h2, .body-text, .stat-row, .cta, .cta-back, .h-line").forEach((el) => io.observe(el));

    let lastNow = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      if (document.hidden) { lastNow = now; return; }
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;

      velocityRef.current *= Math.pow(Math.abs(velocityRef.current) > 200 ? 0.8 : 0.9, dt * 60);
      if (Math.abs(velocityRef.current) < 0.01) velocityRef.current = 0;

      if (Math.abs(velocityRef.current) > 0.2 && !isAnchorScrollingRef.current) {
        const next = Math.max(0, Math.min(window.scrollY + velocityRef.current * 0.1, maxScrollRef.current));
        window.scrollTo(0, next);
        tgtRef.current = next / maxScrollRef.current;
      }

      smoothRef.current += (tgtRef.current - smoothRef.current) * (1 - Math.exp(-dt * 8));
      smoothRef.current = Math.max(0, Math.min(1, smoothRef.current));

      const s = smoothRef.current;
      const p = Math.round(s * 100);

      if (hudPctRef.current) hudPctRef.current.textContent = String(p).padStart(3, "0") + "%";
      if (progFillRef.current) progFillRef.current.style.width = `${p}%`;

      const si = sectionIndexFromScroll(window.scrollY);
      if (si !== lastFaceIdxRef.current) {
        lastFaceIdxRef.current = si;
        const name = FACE_NAMES[si] ?? "";
        const accent = PROJECTS[si].accent;
        document.documentElement.style.setProperty("--accent-color", accent);
        
        if (sceneNameRef.current) sceneNameRef.current.textContent = name;
        if (captionNumRef.current) captionNumRef.current.textContent = String(si + 1).padStart(2, "0");
        if (captionNameRef.current) captionNameRef.current.textContent = name;
        sceneDotsRef.current.forEach((d, i) => { if (d) d.classList.toggle("active", i === si); });
      }

      const base = Math.min(N - 1, Math.floor(s * (N - 1)));
      for (let offset = -3; offset <= 3; offset++) {
        if (offset === 0) continue;
        const idx = base + offset;
        if (idx < 0 || idx >= N) continue;
        setFaceImage(faceAtStop(idx), idx);
      }

      if (N >= 2 && STOPS.length >= 2) {
        const t = s * (N - 1);
        const i = Math.min(Math.floor(t), N - 2);
        const f = easeIO(t - i);
        const rx = STOPS[i].rx + (STOPS[i + 1].rx - STOPS[i].rx) * f;
        const ry = STOPS[i].ry + (STOPS[i + 1].ry - STOPS[i].ry) * f;
        if (cubeRef.current) cubeRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener("change", handleMqChange);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const handleThemeToggle = () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    applyGlobalTheme(cur === "dark" ? "light" : "dark");
  };

  return (
    <>
      <div id="scene">
        <div id="cube" ref={cubeRef}>
          {(["top", "front", "right", "back", "left", "bottom"] as const).map((face, i) => (
            <div key={face} className="face" data-face={face} data-i={i} ref={(el) => { facesRef.current[i] = el; }}>
              <span className="face-ph">{FACE_NAMES[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div id="hud">
        <div id="hud_pct" ref={hudPctRef}>000%</div>
        <div className="progress-bar"><div className="progress-fill" ref={progFillRef} /></div>
        <div className="scene-label" ref={sceneNameRef}>NEWICONS</div>
      </div>

      <button id="theme_toggle" onClick={handleThemeToggle} aria-label="Toggle mode">
        <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
        <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" /></svg>
      </button>

      <div id="scene_strip">
        {PROJECTS.map((_, i) => (
          <a key={i} href={`#s${i}`} className="scene-dot" ref={(el) => { sceneDotsRef.current[i] = el; }} />
        ))}
      </div>

      <div id="face_caption">
        <div id="face_caption_num" ref={captionNumRef}>01</div>
        <div id="face_caption_name" ref={captionNameRef}>NEWICONS</div>
      </div>

      <div id="scroll_container">
        {PROJECTS.map((project, idx) => {
          const isRight = idx % 2 !== 0;
          return (
            <section key={idx} id={`s${idx}`} ref={(el) => { sectionsRef.current[idx] = el; }}>
              <div className={`text-card${isRight ? " right" : ""}`}>
                <div className="h-line" />
                <div className="tag">{project.tag}</div>
                <h2>{project.h2[0]}<br />{project.h2[1]}</h2>
                <p className="body-text">{project.body}</p>
                <div className="stat-row" style={{ justifyContent: isRight ? "flex-end" : "flex-start" }}>
                  {project.stats.map((stat, si) => (
                    <div className="stat" key={si}>
                      <span className="stat-num">{stat.num}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
                <div className="cta-row">
                  {idx > 0 && <a className="cta-back" href={`#s${idx-1}`}>Back</a>}
                  <a className="cta" href={project.url} target="_blank" rel="noopener noreferrer">Visit Site</a>
                  <a className="cta" href={`#s${idx === N-1 ? 0 : idx+1}`}>{idx === N-1 ? "Begin again" : "Next"}</a>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div id="credit">
        <a href="https://newvebsite.vercel.app/" target="_blank" rel="noopener noreferrer">Innovation Ecosystem</a>
      </div>
    </>
  );
}
