"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useRef } from "react";
import "./DipkopBotanicalLanding.css";

// SAMPLE: replace with the real hours, crowd levels and notes
interface DayInfo {
  day: string;
  short: string;
  range: string;
  opens: string;
  closes: string;
  pct: number;
  crowd: string;
  bestFor: string;
  note: string;
}

// Verified DIPKOP Coffee & Matcha hours & Depok WFC rhythm (Sel–Min 10:00–00:00, Senin Tutup)
const DAYS: DayInfo[] = [
  {
    day: "Monday",
    short: "Mon",
    range: "Closed",
    opens: "Closed",
    closes: "—",
    pct: 8,
    crowd: "Closed",
    bestFor: "Rest",
    note: "We take Mondays to reset and prep fresh batches. See you Tuesday from 10:00 WIB.",
  },
  {
    day: "Tuesday",
    short: "Tue",
    range: "10–00",
    opens: "10:00",
    closes: "00:00",
    pct: 45,
    crowd: "Calm",
    bestFor: "WFC",
    note: "Calm and focused — No. 1 Work From Cafe experience with power outlets and smooth ceremonial matcha.",
  },
  {
    day: "Wednesday",
    short: "Wed",
    range: "10–00",
    opens: "10:00",
    closes: "00:00",
    pct: 55,
    crowd: "Steady",
    bestFor: "WFC",
    note: "Steady midweek rhythm. Bring your laptop in the morning, stay for a slow afternoon pour.",
  },
  {
    day: "Thursday",
    short: "Thu",
    range: "10–00",
    opens: "10:00",
    closes: "00:00",
    pct: 60,
    crowd: "Steady",
    bestFor: "Catch-ups",
    note: "The room warms up after work. Pair a Kopi Susu Gula Aren with Salt Bread or Salted Egg Chicken Rice.",
  },
  {
    day: "Friday",
    short: "Fri",
    range: "10–00",
    opens: "10:00",
    closes: "00:00",
    pct: 80,
    crowd: "Lively",
    bestFor: "Friends",
    note: "Lively evening atmosphere until midnight (last order 23:00). Reserve via WhatsApp for the best table.",
  },
  {
    day: "Saturday",
    short: "Sat",
    range: "10–00",
    opens: "10:00",
    closes: "00:00",
    pct: 92,
    crowd: "Busy",
    bestFor: "Groups",
    note: "Our busiest day in Beji, Depok. Reserve ahead via WhatsApp so your table is ready.",
  },
  {
    day: "Sunday",
    short: "Sun",
    range: "10–00",
    opens: "10:00",
    closes: "00:00",
    pct: 82,
    crowd: "Lively",
    bestFor: "Slowing",
    note: "Unhurried Sundays with ceremonial matcha, warm pastry, and open doors until midnight.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "DIPKOP Coffee & Matcha",
  servesCuisine: ["Coffee", "Matcha"],
};

const NOSCRIPT_CSS = `
.wf .cp.is-loading .frame .L,
.wf .cp.is-loading .intro,
.wf .cp .fol:not(.is-ready) { opacity: 1 !important; }
.wf .dy { height: auto !important; background: rgb(23 40 32); color: var(--cream); }
.wf .dy .dy-pin { position: relative; height: auto; padding-bottom: clamp(56px, 8vw, 96px); }
.wf .dy .dy-stage { display: block; margin-top: 36px; }
.wf .dy .dy-track { width: auto; overflow-x: auto; transform: none; padding-left: calc(var(--side) + var(--cell)); padding-bottom: 12px; }
.wf .dy .mo { opacity: 1; }
.wf .dy .dy-clock { display: none; }
`;

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smooth(a: number, b: number, v: number): number {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

function relLuminance(r: number, g: number, b: number): number {
  const toLin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

export function DipkopBotanicalLanding() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = reduceQuery.matches;

    const narrowFolQuery = window.matchMedia(
      "(max-width: 719px), (max-aspect-ratio: 1/1)"
    );

    // Gracefully hide missing local asset files so solid backgrounds remain clean
    const allImgs = Array.from(root.querySelectorAll<HTMLImageElement>("img"));
    const onImgError = (e: Event) => {
      const img = e.currentTarget as HTMLImageElement;
      img.classList.add("is-missing");
    };
    const onImgLoad = (e: Event) => {
      const img = e.currentTarget as HTMLImageElement;
      if (img.naturalWidth > 0) img.classList.remove("is-missing");
    };
    for (const img of allImgs) {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
        img.classList.add("is-missing");
      }
      img.addEventListener("error", onImgError);
      img.addEventListener("load", onImgLoad);
    }
    cleanups.push(() => {
      for (const img of allImgs) {
        img.removeEventListener("error", onImgError);
        img.removeEventListener("load", onImgLoad);
      }
    });

    /* ======================================================================
       1. Story (.cp)
       ====================================================================== */
    const cp = root.querySelector<HTMLElement>(".cp");
    const stage = cp?.querySelector<HTMLElement>(".stage") ?? null;
    const panelA = cp?.querySelector<HTMLElement>(".panel-a") ?? null;
    const panelB = cp?.querySelector<HTMLElement>(".panel-b") ?? null;
    const sights = cp?.querySelector<HTMLElement>(".sights") ?? null;
    const track = cp?.querySelector<HTMLElement>(".track") ?? null;
    const pourImg = cp?.querySelector<HTMLImageElement>(".scene-pour") ?? null;
    const roomImg = cp?.querySelector<HTMLImageElement>(".scene-room") ?? null;

    let deferredLoaded = false;
    const loadDeferred = () => {
      if (deferredLoaded || !cp) return;
      deferredLoaded = true;
      const deferredSources =
        cp.querySelectorAll<HTMLSourceElement>("source[data-srcset]");
      deferredSources.forEach((srcEl) => {
        const val = srcEl.getAttribute("data-srcset");
        if (val) srcEl.setAttribute("srcset", val);
      });
      const deferredImgs = cp.querySelectorAll<HTMLImageElement>(
        "img[data-src], img[data-srcset]"
      );
      deferredImgs.forEach((img) => {
        const ds = img.getAttribute("data-srcset");
        const d = img.getAttribute("data-src");
        if (ds) img.setAttribute("srcset", ds);
        if (d) img.setAttribute("src", d);
        if (img.classList.contains("scene")) {
          const markReady = () => {
            if (img.naturalWidth > 0) {
              img.decode().catch(() => {}).finally(() => {
                if (img.naturalWidth > 0) img.classList.add("is-ready");
              });
            }
          };
          if (img.complete) {
            markReady();
          } else {
            img.addEventListener("load", markReady, { once: true });
          }
        }
      });
    };

    // Loading decode logic
    let safetyTimer: number | undefined;
    let safetyInterval: number | undefined;
    if (cp) {
      const frameImgs = Array.from(
        cp.querySelectorAll<HTMLImageElement>(".frame .L")
      );
      const folImgs = Array.from(cp.querySelectorAll<HTMLImageElement>(".fol"));

      const settleDecode = (img: HTMLImageElement) =>
        img.decode ? img.decode().catch(() => {}) : Promise.resolve();

      const frameReady = Promise.all(frameImgs.map(settleDecode)).then(() => {
        cp.classList.remove("is-loading");
      });

      const folReady = Promise.all(
        folImgs.map((img) =>
          settleDecode(img).finally(() => {
            img.classList.add("is-ready");
          })
        )
      );

      Promise.all([frameReady, folReady]).then(() => {
        const ric = (
          window as Window & {
            requestIdleCallback?: (cb: () => void) => number;
          }
        ).requestIdleCallback;
        if (ric) {
          ric(() => loadDeferred());
        } else {
          window.setTimeout(loadDeferred, 200);
        }
      });

      safetyTimer = window.setTimeout(() => {
        const checkComplete = () => {
          if (frameImgs.every((i) => i.complete)) {
            cp.classList.remove("is-loading");
            if (safetyInterval) window.clearInterval(safetyInterval);
          }
        };
        checkComplete();
        if (cp.classList.contains("is-loading")) {
          safetyInterval = window.setInterval(checkComplete, 1000);
        }
      }, 8000);

      cleanups.push(() => {
        if (safetyTimer) window.clearTimeout(safetyTimer);
        if (safetyInterval) window.clearInterval(safetyInterval);
      });
    }

    // Story animation loop
    let storyRaf = 0;
    let cur = 0;
    let lastTarget = 0;
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    let storyInView = true;

    const runStoryFrame = () => {
      storyRaf = 0;
      if (!cp || !stage) return;

      const span = Math.max(1, cp.offsetHeight - stage.clientHeight);
      const target = clamp(-cp.getBoundingClientRect().top, 0, span);
      const jumped =
        Math.abs(target - lastTarget) > Math.max(window.innerHeight * 0.5, 400);
      lastTarget = target;

      if (jumped || reduce) {
        cur = target;
      } else {
        cur = clamp(cur + (target - cur) * 0.12, target - 240, target + 240);
        if (Math.abs(target - cur) < 0.1) cur = target;
      }

      if (reduce) {
        mx = 0;
        my = 0;
      } else {
        mx += (tmx - mx) * 0.08;
        my += (tmy - my) * 0.08;
        if (Math.abs(tmx - mx) < 0.0005) mx = tmx;
        if (Math.abs(tmy - my) < 0.0005) my = tmy;
      }

      const s = (cur * 3600) / span;
      if (s > 700 && !deferredLoaded) loadDeferred();

      const m = reduce ? 0 : 1;
      const intro = smooth(60, 620, s);
      const push = smooth(0, 1500, s) * m;

      const aIn = smooth(1100, 1500, s);
      const aOut = smooth(2150, 2450, s);
      const paIn = smooth(1350, 1650, s);
      const paOut = smooth(2000, 2250, s);
      const paO = paIn * (1 - paOut);

      const bIn = smooth(2150, 2550, s);
      const pbIn = smooth(2450, 2750, s);
      const pbOut = smooth(2950, 3150, s);
      const pb = pbIn * (1 - pbOut);

      const sIn = Math.pow(smooth(3000, 3500, s), 1.4);

      const pourReady = Boolean(pourImg?.classList.contains("is-ready"));
      const roomReady = Boolean(roomImg?.classList.contains("is-ready"));
      const covered = (aIn > 0.999 && pourReady) || (bIn > 0.999 && roomReady);
      cp.classList.toggle("is-covered", covered);

      const st = cp.style;
      st.setProperty("--title-y", `${intro * -220 * m}px`);
      st.setProperty("--title-s", `${1 - intro * 0.08 * m}`);
      st.setProperty("--title-o", `${1 - intro}`);
      st.setProperty("--intro-y", `${intro * 80 * m}px`);
      st.setProperty("--intro-o", `${1 - intro}`);

      if (!covered) {
        st.setProperty("--sky-s", `${1 + push * 0.04}`);
        st.setProperty("--far-s", `${1 + push * 0.1}`);
        st.setProperty("--bal-s", `${1 + push * 0.12}`);
        st.setProperty("--bal-y", `calc(${push * -16}vh + ${my * -6}px)`);
        st.setProperty("--land-s", `${1 + push * 0.2}`);

        st.setProperty("--sky-x", `${mx * -4}px`);
        st.setProperty("--far-x", `${mx * -9}px`);
        st.setProperty("--far-y", `${my * -3}px`);
        st.setProperty("--bal-x", `${mx * -16}px`);
        st.setProperty("--land-x", `${mx * -14}px`);
        st.setProperty("--land-y", `${my * -5}px`);

        const out = narrowFolQuery.matches ? 74 : 55;
        st.setProperty("--cl-x", `calc(${-out - push * 60}% + ${mx * -28}px)`);
        st.setProperty("--cr-x", `calc(${out + push * 60}% + ${mx * -28}px)`);
        const folS = `${1.06 + push * 0.5}`;
        st.setProperty("--cl-s", folS);
        st.setProperty("--cr-s", folS);
        const folY = `${my * -8}px`;
        st.setProperty("--cl-y", folY);
        st.setProperty("--cr-y", folY);
      }

      st.setProperty("--a-o", `${aIn}`);
      st.setProperty("--a-s", `${m ? 1.1 - aIn * 0.1 + aOut * 0.04 : 1}`);
      st.setProperty("--pa-o", `${paO}`);
      st.setProperty("--pa-y", `${((1 - paIn) * 50 - paOut * 80) * m}px`);

      st.setProperty("--b-o", `${bIn}`);
      st.setProperty("--pb-o", `${pb}`);
      st.setProperty("--pb-y", `${((1 - pbIn) * 50 - pbOut * 80) * m}px`);
      st.setProperty("--b-s", `${m ? 1.1 - bIn * 0.1 + sIn * 0.04 : 1}`);
      st.setProperty(
        "--b-filter",
        sIn > 0.001
          ? `blur(${sIn * 6 * m}px) brightness(${1 - sIn * 0.3})`
          : "none"
      );
      st.setProperty(
        "--sh",
        `${Math.max(aIn * (1 - aOut) * 0.55, pb * 0.65, sIn * 0.7)}`
      );
      st.setProperty("--s-x", `${(1 - sIn) * 100 * m}vw`);
      st.setProperty("--s-o", `${m ? 1 : sIn}`);
      st.setProperty("--s-nav", `${smooth(3350, 3550, s)}`);

      panelA?.classList.toggle("is-on", paO > 0.6);
      panelB?.classList.toggle("is-on", pb > 0.6);
      sights?.classList.toggle("is-on", sIn > 0.99);

      const stillMoving =
        Math.abs(target - cur) >= 0.1 ||
        (!reduce &&
          (Math.abs(tmx - mx) >= 0.0005 || Math.abs(tmy - my) >= 0.0005));
      if (stillMoving && storyInView) {
        storyRaf = window.requestAnimationFrame(runStoryFrame);
      }
    };

    const requestStoryFrame = () => {
      if (!storyRaf && storyInView) {
        storyRaf = window.requestAnimationFrame(runStoryFrame);
      }
    };

    const scrollToStoryPos = (sPos: number, smoothBehavior: boolean) => {
      if (!cp || !stage) return;
      const span = Math.max(1, cp.offsetHeight - stage.clientHeight);
      const y = cp.getBoundingClientRect().top + window.scrollY + (sPos * span) / 3600;
      window.scrollTo({
        top: y,
        left: 0,
        behavior: smoothBehavior && !reduce ? "smooth" : "auto",
      });
    };

    if (cp && stage) {
      const onStageScroll = () => {
        if (stage.scrollLeft !== 0 || stage.scrollTop !== 0) {
          stage.scrollLeft = 0;
          stage.scrollTop = 0;
        }
      };
      stage.addEventListener("scroll", onStageScroll);

      const onCpFocusIn = (e: FocusEvent) => {
        const t = e.target as HTMLElement | null;
        if (!t || !t.matches(":focus-visible")) return;
        if (panelB?.contains(t)) {
          scrollToStoryPos(2850, false);
        } else if (sights?.contains(t)) {
          scrollToStoryPos(3600, false);
        }
      };
      cp.addEventListener("focusin", onCpFocusIn);

      cleanups.push(() => {
        stage.removeEventListener("scroll", onStageScroll);
        cp.removeEventListener("focusin", onCpFocusIn);
      });
    }

    // Our Story anchor click -> scroll to s = 1700
    const storyLinks = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('a[href="#story"]')
    );
    const onStoryLinkClick = (e: MouseEvent) => {
      e.preventDefault();
      scrollToStoryPos(1700, true);
    };
    for (const link of storyLinks) {
      link.addEventListener("click", onStoryLinkClick);
    }
    cleanups.push(() => {
      for (const link of storyLinks) {
        link.removeEventListener("click", onStoryLinkClick);
      }
    });

    // Pointer parallax (mouse only)
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce || !storyInView) return;
      tmx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      tmy = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      requestStoryFrame();
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    cleanups.push(() => window.removeEventListener("pointermove", onPointerMove));

    /* ======================================================================
       2–5. Shared Section Loop (Menu, Day, Footer)
       ====================================================================== */
    const jr = root.querySelector<HTMLElement>(".jr");
    const jrLineP = jr?.querySelector<HTMLElement>(".jr-line p") ?? null;
    const jcards = jr
      ? Array.from(jr.querySelectorAll<HTMLElement>(".jcard"))
      : [];

    const dy = root.querySelector<HTMLElement>(".dy");
    const dyPin = dy?.querySelector<HTMLElement>(".dy-pin") ?? null;
    const dyTrack = dy?.querySelector<HTMLElement>(".dy-track") ?? null;
    const dyReels = dy
      ? Array.from(dy.querySelectorAll<HTMLElement>(".dy-clock .reel > span"))
      : [];
    const dyMoments = dy
      ? Array.from(dy.querySelectorAll<HTMLElement>(".mo"))
      : [];
    const dyRailItems = dy
      ? Array.from(dy.querySelectorAll<HTMLElement>(".rail li"))
      : [];

    const ft = root.querySelector<HTMLElement>(".ft");
    const ftScene = ft?.querySelector<HTMLElement>(".ft-scene") ?? null;

    const DAY_STOPS: [number, number, number][] = [
      [37, 61, 48], // morning forest
      [199, 213, 165], // late morning matcha
      [233, 225, 210], // midday cream
      [140, 93, 59], // late afternoon coffee
      [23, 40, 32], // night deep green
    ];
    const DAY_DIGITS = [
      [0, 8, 0, 0],
      [1, 1, 0, 0],
      [1, 4, 0, 0],
      [1, 7, 0, 0],
      [2, 0, 0, 0],
    ];

    let dyTravel = 0;
    const updateDaySize = () => {
      if (!dy || !dyPin || !dyTrack) return;
      if (reduce) {
        dy.style.height = "";
        dyTrack.setAttribute("tabindex", "0");
        return;
      }
      dyTrack.removeAttribute("tabindex");
      dyTravel = Math.max(0, dyTrack.scrollWidth - dyPin.clientWidth);
      dy.style.height = `${dyPin.clientHeight + dyTravel}px`;
    };

    const updateTrackTabIndex = () => {
      if (!track) return;
      if (track.scrollWidth > track.clientWidth + 1) {
        track.setAttribute("tabindex", "0");
      } else {
        track.removeAttribute("tabindex");
      }
    };

    const visibleSections = new Set<Element>();
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === cp) {
            storyInView = entry.isIntersecting;
            if (storyInView) requestStoryFrame();
          } else {
            if (entry.isIntersecting) {
              visibleSections.add(entry.target);
            } else {
              visibleSections.delete(entry.target);
            }
          }
        }
        requestSectionFrame();
      },
      { rootMargin: "20% 0px" }
    );

    if (cp) sectionObserver.observe(cp);
    if (jr) sectionObserver.observe(jr);
    if (dy) sectionObserver.observe(dy);
    if (ftScene) sectionObserver.observe(ftScene);
    cleanups.push(() => sectionObserver.disconnect());

    let secRaf = 0;
    const runSectionFrame = () => {
      secRaf = 0;
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      // Menu (.jr)
      if (jr && visibleSections.has(jr)) {
        if (!reduce) {
          if (jrLineP) {
            const rect = jrLineP.parentElement!.getBoundingClientRect();
            const p = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
            const mq = vw * 0.04 - (p - 0.3) * jrLineP.scrollWidth * 0.32;
            jrLineP.style.setProperty("--mq", `${mq}px`);
          }
          for (let i = 0; i < jcards.length; i++) {
            const card = jcards[i];
            if (i === jcards.length - 1) {
              card.style.setProperty("--cover", "0");
            } else {
              const nextRect = jcards[i + 1].getBoundingClientRect();
              const stickyTop = parseFloat(getComputedStyle(card).top) || 0;
              const cover = clamp(
                1 - (nextRect.top - stickyTop) / Math.max(1, vh - stickyTop),
                0,
                1
              );
              card.style.setProperty("--cover", `${cover}`);
            }
          }
        } else {
          jrLineP?.style.removeProperty("--mq");
          for (const card of jcards) card.style.setProperty("--cover", "0");
        }
      }

      // Day (.dy)
      if (dy && dyPin && dyTrack && visibleSections.has(dy) && !reduce) {
        const denom = Math.max(1, dy.offsetHeight - dyPin.clientHeight);
        const p = clamp(-dy.getBoundingClientRect().top / denom, 0, 1);
        dyTrack.style.setProperty("--dx", `${-p * dyTravel}px`);
        dy.style.setProperty("--p", `${p}`);

        const f = p * 4;
        const i = Math.min(3, Math.floor(f));
        const e = smooth(0.3, 0.7, f - i);

        const c0 = DAY_STOPS[i];
        const c1 = DAY_STOPS[i + 1];
        const r = Math.round(c0[0] + (c1[0] - c0[0]) * e);
        const g = Math.round(c0[1] + (c1[1] - c0[1]) * e);
        const b = Math.round(c0[2] + (c1[2] - c0[2]) * e);
        dy.style.setProperty("--dy-bg", `rgb(${r} ${g} ${b})`);
        dy.classList.toggle("is-light", relLuminance(r, g, b) > 0.3);

        const d0 = DAY_DIGITS[i];
        const d1 = DAY_DIGITS[i + 1];
        for (let k = 0; k < dyReels.length; k++) {
          const val = d0[k] + (d1[k] - d0[k]) * e;
          dyReels[k].style.setProperty("--d", `${val}`);
        }

        const activeIdx = Math.round(f);
        dyMoments.forEach((mo, idx) =>
          mo.classList.toggle("is-on", idx === activeIdx)
        );
        dyRailItems.forEach((li, idx) =>
          li.classList.toggle("is-on", idx === activeIdx)
        );
      }

      // Footer (.ft)
      if (ft && ftScene && visibleSections.has(ftScene) && !reduce) {
        const t = clamp((vh - ftScene.getBoundingClientRect().top) / vh, 0, 1);
        ft.style.setProperty("--ft-y", `${(1 - t) * 120}px`);
        ft.style.setProperty("--ft-s", `${1.08 - t * 0.06}`);
      }
    };

    const requestSectionFrame = () => {
      if (!secRaf) {
        secRaf = window.requestAnimationFrame(runSectionFrame);
      }
    };

    const onScroll = () => {
      requestStoryFrame();
      requestSectionFrame();
    };
    const onResize = () => {
      updateDaySize();
      updateTrackTabIndex();
      requestStoryFrame();
      requestSectionFrame();
      if (window.innerWidth >= 1100) closeMobileMenu();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (storyRaf) window.cancelAnimationFrame(storyRaf);
      if (secRaf) window.cancelAnimationFrame(secRaf);
    });

    const onReduceChange = (e: MediaQueryListEvent) => {
      reduce = e.matches;
      updateDaySize();
      if (reduce && ft) {
        ft.style.removeProperty("--ft-y");
        ft.style.removeProperty("--ft-s");
      }
      requestStoryFrame();
      requestSectionFrame();
    };
    reduceQuery.addEventListener("change", onReduceChange);
    cleanups.push(() =>
      reduceQuery.removeEventListener("change", onReduceChange)
    );

    /* ======================================================================
       4. Gallery Reveal (.gl)
       ====================================================================== */
    const gl = root.querySelector<HTMLElement>(".gl");
    if (gl && !reduce) {
      const figs = Array.from(gl.querySelectorAll<HTMLElement>(".gl-grid figure"));
      gl.classList.add("has-reveal");
      const glObserver = new IntersectionObserver(
        (entries) => {
          let rowIdx = 0;
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const fig = entry.target as HTMLElement;
              fig.style.setProperty("--stagger", `${rowIdx * 60}ms`);
              fig.classList.add("is-in");
              glObserver.unobserve(fig);
              rowIdx++;
            }
          }
        },
        { threshold: 0.12 }
      );
      figs.forEach((fig) => glObserver.observe(fig));
      cleanups.push(() => glObserver.disconnect());
    }

    /* ======================================================================
       5. Visit Week Board (.vs)
       ====================================================================== */
    const vs = root.querySelector<HTMLElement>(".vs");
    if (vs) {
      const tabs = Array.from(
        vs.querySelectorAll<HTMLButtonElement>('.vs-board [role="tab"]')
      );
      const panel = vs.querySelector<HTMLElement>("#vs-panel");
      const dayEl = vs.querySelector<HTMLElement>(".vs-day");
      const noteEl = vs.querySelector<HTMLElement>(".vs-note");
      const factDds = Array.from(
        vs.querySelectorAll<HTMLElement>(".vs-facts dd")
      );
      const planLabel = vs.querySelector<HTMLElement>(".vs-plan-label");

      // Monday = 0 ... Sunday = 6
      const todayIdx = (new Date().getDay() + 6) % 7;
      tabs.forEach((btn, idx) => {
        const d = DAYS[idx];
        const isToday = idx === todayIdx;
        if (isToday) {
          btn.classList.add("today");
          const pctEl = btn.querySelector(".pct");
          if (pctEl && !pctEl.querySelector(".sr-only")) {
            const sr = document.createElement("span");
            sr.className = "sr-only";
            sr.textContent = ", today";
            pctEl.appendChild(sr);
          }
        }
        btn.setAttribute(
          "aria-label",
          `${isToday ? "Today, " : ""}${d.day}: open ${d.opens}–${d.closes}, usually ${d.crowd}`
        );
      });

      const selectDay = (idx: number, animate: boolean) => {
        const d = DAYS[idx];
        tabs.forEach((btn, i) => {
          const active = i === idx;
          btn.setAttribute("aria-selected", active ? "true" : "false");
          btn.setAttribute("tabindex", active ? "0" : "-1");
        });
        panel?.setAttribute("aria-labelledby", `vs-${idx + 1}`);
        if (dayEl) dayEl.textContent = d.day;
        if (noteEl) noteEl.textContent = d.note;
        if (factDds[0]) factDds[0].textContent = d.opens;
        if (factDds[1]) factDds[1].textContent = d.closes;
        if (factDds[2]) factDds[2].textContent = d.crowd;
        if (factDds[3]) factDds[3].textContent = d.bestFor;
        if (planLabel) planLabel.textContent = `Plan your visit on ${d.day}`;

        if (animate && !reduce) {
          const targets = [dayEl, noteEl, ...factDds].filter(
            (el): el is HTMLElement => Boolean(el)
          );
          for (const el of targets) {
            el.classList.remove("is-swap");
            void el.offsetWidth;
            el.classList.add("is-swap");
          }
        }
      };

      selectDay(todayIdx, false);

      const onTabClick = (idx: number) => () => selectDay(idx, true);
      const onTabKeyDown = (idx: number) => (e: KeyboardEvent) => {
        let next = -1;
        if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft")
          next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next !== -1) {
          e.preventDefault();
          selectDay(next, true);
          tabs[next]?.focus();
        }
      };

      const clickHandlers = tabs.map((_, idx) => onTabClick(idx));
      const keyHandlers = tabs.map((_, idx) => onTabKeyDown(idx));
      tabs.forEach((btn, idx) => {
        btn.addEventListener("click", clickHandlers[idx]);
        btn.addEventListener("keydown", keyHandlers[idx]);
      });
      cleanups.push(() => {
        tabs.forEach((btn, idx) => {
          btn.removeEventListener("click", clickHandlers[idx]);
          btn.removeEventListener("keydown", keyHandlers[idx]);
        });
      });
    }

    /* ======================================================================
       Mobile Menu Button (< 1100px)
       ====================================================================== */
    const menuBtn = root.querySelector<HTMLButtonElement>(".top .menu");
    const mainNav = root.querySelector<HTMLElement>("#main-nav");

    const closeMobileMenu = (refocusBtn = false) => {
      if (!menuBtn || !mainNav) return;
      if (!mainNav.classList.contains("is-open")) return;
      mainNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      if (refocusBtn) menuBtn.focus();
    };

    if (menuBtn && mainNav) {
      const onMenuClick = () => {
        const opening = !mainNav.classList.contains("is-open");
        mainNav.classList.toggle("is-open", opening);
        menuBtn.setAttribute("aria-expanded", opening ? "true" : "false");
        if (opening) {
          mainNav.querySelector<HTMLAnchorElement>("a")?.focus();
        }
      };

      const onNavLinkClick = (e: Event) => {
        if ((e.target as HTMLElement).closest("a")) {
          closeMobileMenu();
        }
      };

      const onDocClick = (e: MouseEvent) => {
        const target = e.target as Node;
        if (!mainNav.contains(target) && !menuBtn.contains(target)) {
          closeMobileMenu();
        }
      };

      const onDocKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && mainNav.classList.contains("is-open")) {
          const active = document.activeElement;
          if (active && (mainNav.contains(active) || menuBtn.contains(active))) {
            closeMobileMenu(true);
          }
        }
      };

      const onFocusOut = (e: FocusEvent) => {
        if (!mainNav.classList.contains("is-open")) return;
        const rel = e.relatedTarget as Node | null;
        if (rel && !mainNav.contains(rel) && !menuBtn.contains(rel)) {
          closeMobileMenu();
        }
      };

      menuBtn.addEventListener("click", onMenuClick);
      mainNav.addEventListener("click", onNavLinkClick);
      mainNav.addEventListener("focusout", onFocusOut);
      menuBtn.addEventListener("focusout", onFocusOut);
      document.addEventListener("click", onDocClick);
      document.addEventListener("keydown", onDocKeyDown);

      cleanups.push(() => {
        menuBtn.removeEventListener("click", onMenuClick);
        mainNav.removeEventListener("click", onNavLinkClick);
        mainNav.removeEventListener("focusout", onFocusOut);
        menuBtn.removeEventListener("focusout", onFocusOut);
        document.removeEventListener("click", onDocClick);
        document.removeEventListener("keydown", onDocKeyDown);
      });
    }

    // Initial layout measurements & paint
    updateDaySize();
    updateTrackTabIndex();
    runStoryFrame();
    runSectionFrame();

    return () => {
      for (const fn of cleanups) fn();
    };
  }, []);

  return (
    <div className="wf" ref={rootRef}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: NOSCRIPT_CSS }} />
      </noscript>

      {/* Icon Sprite */}
      <svg className="sprite" aria-hidden="true" focusable="false">
        <symbol id="i-arrow" viewBox="0 0 20 20">
          <path d="M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5" />
        </symbol>
        <symbol id="i-arrow-ne" viewBox="0 0 20 20">
          <path d="M5.5 14.5l9-9M7.5 5.5h7v7" />
        </symbol>
      </svg>

      {/* Skip Link */}
      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* Header */}
      <div className="hd">
        <header className="top">
          {/* official logo from dipkoplogo.jpg */}
          <a className="brand" href="#home">
            <img
              src="/images/dipkop-logo.png"
              alt="DIPKOP Coffee & Matcha"
              height={36}
            />
          </a>

          <nav className="nav" id="main-nav" aria-label="Main">
            <a href="#home">Home</a>
            <a href="#story">Our Story</a>
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#visit">Location</a>
          </nav>

          <div className="tools">
            <button
              className="menu"
              type="button"
              aria-expanded="false"
              aria-controls="main-nav"
              aria-label="Menu"
            >
              <svg
                width="18"
                height="12"
                viewBox="0 0 18 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M1 3h16M1 9h16" />
              </svg>
            </button>
            <a className="pill" href="#visit">
              Visit Us
            </a>
          </div>
        </header>
      </div>

      <main id="main" tabIndex={-1}>
        {/* 1. Story */}
        <section
          className="cp is-loading"
          id="home"
          aria-labelledby="cp-title"
        >
          <div className="stage" id="story">
            <div className="frame">
              <picture>
                <source
                  media="(max-aspect-ratio: 3/4)"
                  srcSet="assets/dipkop/back-p-800.webp 800w, assets/dipkop/back-p-1211.webp 1211w"
                  sizes="max(100vw, 78.84vh)"
                />
                <img
                  className="L back"
                  alt=""
                  src="assets/dipkop/back-1800.webp"
                  srcSet="assets/dipkop/back-1200.webp 1200w, assets/dipkop/back-1800.webp 1800w, assets/dipkop/back-2752.webp 2752w"
                  sizes="max(100vw, 177.78vh)"
                  width={2752}
                  height={1536}
                />
              </picture>

              <h1 className="title" id="cp-title">
                <span className="sr-only">DIPKOP Coffee &amp; Matcha — </span>
                DIPKOP
              </h1>

              <picture>
                <source
                  media="(max-aspect-ratio: 3/4)"
                  srcSet="assets/dipkop/far-p-800.webp 800w, assets/dipkop/far-p-1211.webp 1211w"
                  sizes="max(100vw, 78.84vh)"
                />
                <img
                  className="L far"
                  alt=""
                  src="assets/dipkop/far-1800.webp"
                  srcSet="assets/dipkop/far-1200.webp 1200w, assets/dipkop/far-1800.webp 1800w, assets/dipkop/far-2752.webp 2752w"
                  sizes="max(100vw, 177.78vh)"
                  width={2752}
                  height={1536}
                />
              </picture>

              <picture>
                <source
                  media="(max-aspect-ratio: 3/4)"
                  srcSet="assets/dipkop/hang-p-800.webp 800w, assets/dipkop/hang-p-1211.webp 1211w"
                  sizes="max(100vw, 78.84vh)"
                />
                <img
                  className="L hang"
                  alt=""
                  src="assets/dipkop/hang-1800.webp"
                  srcSet="assets/dipkop/hang-1200.webp 1200w, assets/dipkop/hang-1800.webp 1800w, assets/dipkop/hang-2752.webp 2752w"
                  sizes="max(100vw, 177.78vh)"
                  width={2752}
                  height={1536}
                />
              </picture>

              <picture>
                <source
                  media="(max-aspect-ratio: 3/4)"
                  srcSet="assets/dipkop/table-p-800.webp 800w, assets/dipkop/table-p-1211.webp 1211w"
                  sizes="max(100vw, 78.84vh)"
                />
                <img
                  className="L table"
                  alt="Iced coffee and a matcha latte on a dark wooden table in the DIPKOP café, with leaves and hanging lamps behind"
                  src="assets/dipkop/table-1800.webp"
                  srcSet="assets/dipkop/table-1200.webp 1200w, assets/dipkop/table-1800.webp 1800w, assets/dipkop/table-2752.webp 2752w"
                  sizes="max(100vw, 177.78vh)"
                  width={2752}
                  height={1536}
                />
              </picture>
            </div>

            <img
              className="fol fol-l"
              alt=""
              src="assets/dipkop/fol-left-988.webp"
              srcSet="assets/dipkop/fol-left-635.webp 635w, assets/dipkop/fol-left-988.webp 988w, assets/dipkop/fol-left-1411.webp 1411w"
              sizes="80vh"
              width={1411}
              height={1536}
            />
            <img
              className="fol fol-r"
              alt=""
              src="assets/dipkop/fol-right-822.webp"
              srcSet="assets/dipkop/fol-right-528.webp 528w, assets/dipkop/fol-right-822.webp 822w, assets/dipkop/fol-right-1174.webp 1174w"
              sizes="70vh"
              width={1174}
              height={1536}
            />

            {/* Deferred story scenes */}
            <picture>
              <source
                media="(max-aspect-ratio: 3/4)"
                data-srcset="assets/dipkop/pour-p-800.webp 800w, assets/dipkop/pour-p-1211.webp 1211w"
                sizes="max(100vw, 78.84vh)"
              />
              <img
                className="scene scene-pour"
                alt="A barista pouring matcha in soft morning window light, steam rising"
                data-src="assets/dipkop/pour-1800.webp"
                data-srcset="assets/dipkop/pour-1200.webp 1200w, assets/dipkop/pour-1800.webp 1800w, assets/dipkop/pour-2752.webp 2752w"
                sizes="max(100vw, 177.78vh)"
                width={2752}
                height={1536}
              />
            </picture>

            <picture>
              <source
                media="(max-aspect-ratio: 3/4)"
                data-srcset="assets/dipkop/room-p-800.webp 800w, assets/dipkop/room-p-1211.webp 1211w"
                sizes="max(100vw, 78.84vh)"
              />
              <img
                className="scene scene-room"
                alt="The DIPKOP café interior: warm lamps, plants and a table by the window"
                data-src="assets/dipkop/room-1800.webp"
                data-srcset="assets/dipkop/room-1200.webp 1200w, assets/dipkop/room-1800.webp 1800w, assets/dipkop/room-2752.webp 2752w"
                sizes="max(100vw, 177.78vh)"
                width={2752}
                height={1536}
              />
            </picture>

            <div className="shade" aria-hidden="true" />

            <div className="intro">
              <p className="kicker">Coffee, Matcha &amp; Moments.</p>
              <p>
                Coffee, matcha and a corner of green to slow down in: warm
                light, good cups and a little time for yourself.
              </p>
              <ul className="tags" aria-label="Highlights">
                <li>Coffee</li>
                <li>Matcha</li>
                <li>Signature drinks</li>
              </ul>
            </div>

            <section className="panel panel-a" aria-label="Our Story">
              <h2>Made for slow moments.</h2>
              <p>
                DIPKOP is a place to sit down, breathe out and enjoy a good cup.
                Coffee that is bold and warm, matcha that is green and smooth,
                and a corner of plants to enjoy them in.
              </p>
              <dl className="facts">
                <div>
                  <dt>Coffee</dt>
                  <dd>bold, rich and made to linger</dd>
                </div>
                <div>
                  <dt>Matcha</dt>
                  <dd>green, smooth and quietly bright</dd>
                </div>
              </dl>
            </section>

            <section className="panel panel-b" aria-label="Atmosphere">
              <h2>Stay a little longer.</h2>
              <p>
                A warm room, soft light and green all around. Find a table,
                order something slow, and let the afternoon take its time.
              </p>
              <a className="pill" href="#menu">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-arrow-ne" />
                </svg>
                See the menu
              </a>
            </section>

            <section className="sights" aria-labelledby="sights-title">
              <div className="sights-head">
                <h2 id="sights-title">Four to start with</h2>
                <a className="more" href="#menu">
                  All drinks
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </div>

              <ul className="track" aria-label="Signature drinks">
                <li className="card">
                  <span className="k">Coffee · #1 Best Seller</span>
                  <img
                    alt=""
                    src="/assets/dipkop/cup-1.webp"
                    loading="lazy"
                    decoding="async"
                    width={320}
                    height={320}
                  />
                  <h3>Kopi Susu Gula Aren</h3>
                  <p>Espresso, fresh milk, and palm sugar poured over ice.</p>
                  <span className="price">Rp 25.000</span>
                </li>
                <li className="card">
                  <span className="k">Ceremonial Matcha</span>
                  <img
                    alt=""
                    src="/assets/dipkop/cup-2.webp"
                    loading="lazy"
                    decoding="async"
                    width={320}
                    height={320}
                  />
                  <h3>Signature Matcha Latte</h3>
                  <p>
                    Ceremonial Uji matcha whisked smooth and softened with milk.
                  </p>
                  <span className="price">Rp 32.000</span>
                </li>
                <li className="card">
                  <span className="k">Signature</span>
                  <img
                    alt=""
                    src="/assets/dipkop/cup-3.webp"
                    loading="lazy"
                    decoding="async"
                    width={320}
                    height={320}
                  />
                  <h3>Strawberry Matcha</h3>
                  <p>
                    Layered ceremonial matcha, creamy milk, and sweet strawberry.
                  </p>
                  <span className="price">Rp 35.000</span>
                </li>
                <li className="card">
                  <span className="k">Favorit Gen-Z</span>
                  <img
                    alt=""
                    src="/assets/dipkop/cup-4.webp"
                    loading="lazy"
                    decoding="async"
                    width={320}
                    height={320}
                  />
                  <h3>Pistachio Mont Blanc</h3>
                  <p>A DIPKOP house creation made for slow Depok afternoons.</p>
                  <span className="price">Rp 35.000</span>
                </li>
              </ul>
            </section>
          </div>
        </section>

        {/* 2. Menu */}
        <section className="jr" id="menu" aria-labelledby="jr-title">
          <div className="lines" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="wrap sec-head">
            <p className="label">
              <b>01</b> Menu
            </p>
            <h2 id="jr-title">Coffee, matcha and everything between.</h2>
            <div className="side">
              <p>
                A short menu made to be enjoyed slowly: coffee for the early
                start, matcha for the soft middle of the day, and signature
                drinks for when you want something of your own.
              </p>
              <a className="more" href="#visit">
                Visit to taste
                <svg className="ico" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </div>

          <div className="jr-line" aria-hidden="true">
            <p>
              Coffee
              <i className="leaf" />
              Matcha
              <i className="leaf" />
              Moments
              <i className="leaf" />
              Coffee
              <i className="leaf" />
              Matcha
              <i className="leaf" />
              Moments
              <i className="leaf" />
            </p>
          </div>

          <ol className="jr-stack">
            {/* SAMPLE: replace menu category details & prices */}
            <li className="jcard">
              <picture>
                <source
                  media="(max-aspect-ratio: 3/4)"
                  srcSet="assets/dipkop/menu-coffee-p-800.webp 800w, assets/dipkop/menu-coffee-p-1200.webp 1200w"
                  sizes="100vw"
                />
                <img
                  alt=""
                  src="assets/dipkop/menu-coffee-1600.webp"
                  srcSet="assets/dipkop/menu-coffee-1000.webp 1000w, assets/dipkop/menu-coffee-1600.webp 1600w"
                  sizes="100vw"
                  width={1600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className="jcard-top">
                <span className="no">Nº 001</span>
                <span>
                  <small>Served</small>Hot or iced
                </span>
                <span>
                  <small>From</small>Rp 18.000
                </span>
                <span>
                  <small>Best for</small>Mornings &amp; WFC
                </span>
              </div>
              <div className="jcard-foot">
                <h3>
                  <a href="#visit">Coffee, slow and strong</a>
                </h3>
                <p>
                  Espresso and milk drinks built around a rich, balanced cup.
                  Start with the classics, stay for the house favourites.
                </p>
                <span className="go" aria-hidden="true">
                  Visit to taste
                  <i>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </i>
                </span>
              </div>
            </li>

            {/* SAMPLE: replace menu category details & prices */}
            <li className="jcard">
              <picture>
                <source
                  media="(max-aspect-ratio: 3/4)"
                  srcSet="assets/dipkop/menu-matcha-p-800.webp 800w, assets/dipkop/menu-matcha-p-1200.webp 1200w"
                  sizes="100vw"
                />
                <img
                  alt=""
                  src="assets/dipkop/menu-matcha-1600.webp"
                  srcSet="assets/dipkop/menu-matcha-1000.webp 1000w, assets/dipkop/menu-matcha-1600.webp 1600w"
                  sizes="100vw"
                  width={1600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className="jcard-top">
                <span className="no">Nº 002</span>
                <span>
                  <small>Served</small>Hot or iced
                </span>
                <span>
                  <small>From</small>Rp 29.000
                </span>
                <span>
                  <small>Best for</small>Afternoons
                </span>
              </div>
              <div className="jcard-foot">
                <h3>
                  <a href="#visit">Matcha, green and calm</a>
                </h3>
                <p>
                  Whisked matcha served plain, with milk or over ice, for a
                  softer kind of energy.
                </p>
                <span className="go" aria-hidden="true">
                  Visit to taste
                  <i>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </i>
                </span>
              </div>
            </li>

            {/* SAMPLE: replace menu category details & prices */}
            <li className="jcard">
              <picture>
                <source
                  media="(max-aspect-ratio: 3/4)"
                  srcSet="assets/dipkop/menu-signature-p-800.webp 800w, assets/dipkop/menu-signature-p-1200.webp 1200w"
                  sizes="100vw"
                />
                <img
                  alt=""
                  src="assets/dipkop/menu-signature-1600.webp"
                  srcSet="assets/dipkop/menu-signature-1000.webp 1000w, assets/dipkop/menu-signature-1600.webp 1600w"
                  sizes="100vw"
                  width={1600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className="jcard-top">
                <span className="no">Nº 003</span>
                <span>
                  <small>Served</small>Hot or iced
                </span>
                <span>
                  <small>From</small>Rp 25.000
                </span>
                <span>
                  <small>Best for</small>Evenings
                </span>
              </div>
              <div className="jcard-foot">
                <h3>
                  <a href="#visit">Where coffee meets matcha</a>
                </h3>
                <p>
                  House creations that bring coffee, matcha and a little
                  sweetness together, made to share a moment.
                </p>
                <span className="go" aria-hidden="true">
                  Visit to taste
                  <i>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-arrow" />
                    </svg>
                  </i>
                </span>
              </div>
            </li>
          </ol>
        </section>

        {/* 3. A day */}
        <section className="dy" aria-labelledby="dy-title">
          <div className="dy-pin">
            <div className="lines" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>

            <div className="wrap dy-top">
              <p className="label">
                <b>02</b> A day at DIPKOP
              </p>
              <h2 id="dy-title">From the first shot to the last cup.</h2>
              <div className="rail" aria-hidden="true">
                <ol>
                  <li className="is-on">08:00</li>
                  <li>11:00</li>
                  <li>14:00</li>
                  <li>17:00</li>
                  <li>20:00</li>
                </ol>
                <span>
                  <i />
                </span>
              </div>
            </div>

            <div className="dy-stage">
              <p className="dy-clock" aria-hidden="true">
                <span className="reel">
                  <span style={{ ["--d" as string]: 0 }}>
                    0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8
                    <br />9
                  </span>
                </span>
                <span className="reel">
                  <span style={{ ["--d" as string]: 8 }}>
                    0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8
                    <br />9
                  </span>
                </span>
                <span>:</span>
                <span className="reel">
                  <span style={{ ["--d" as string]: 0 }}>
                    0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8
                    <br />9
                  </span>
                </span>
                <span className="reel">
                  <span style={{ ["--d" as string]: 0 }}>
                    0<br />1<br />2<br />3<br />4<br />5<br />6<br />7<br />8
                    <br />9
                  </span>
                </span>
              </p>

              {/* SAMPLE: replace with real moments and times */}
              <ol className="dy-track" aria-label="A day at DIPKOP, hour by hour">
                <li className="mo is-on">
                  <figure>
                    <img
                      src="assets/dipkop/day-0800-800.webp"
                      srcSet="assets/dipkop/day-0800-480.webp 480w, assets/dipkop/day-0800-800.webp 800w, assets/dipkop/day-0800-1200.webp 1200w"
                      sizes="(max-width: 719px) 70vw, 23vw"
                      alt="A barista pouring espresso into a glass of cold milk in soft morning light"
                      width={1200}
                      height={1500}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="mo-meta">
                    <time dateTime="08:00">08:00</time>
                    <h3>The first pour</h3>
                    <p>
                      Fresh grounds, warm light through the leaves, and the
                      quiet before the room fills up.
                    </p>
                  </div>
                </li>

                <li className="mo">
                  <figure>
                    <img
                      src="assets/dipkop/day-1100-800.webp"
                      srcSet="assets/dipkop/day-1100-480.webp 480w, assets/dipkop/day-1100-800.webp 800w, assets/dipkop/day-1100-1200.webp 1200w"
                      sizes="(max-width: 719px) 70vw, 23vw"
                      alt="A bowl of whisked matcha on a wooden table beside a window"
                      width={1200}
                      height={1500}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="mo-meta">
                    <time dateTime="11:00">11:00</time>
                    <h3>A matcha break</h3>
                    <p>
                      Matcha whisked green in a ceramic bowl, a table by the
                      window and nowhere to be.
                    </p>
                  </div>
                </li>

                <li className="mo">
                  <figure>
                    <img
                      src="assets/dipkop/day-1400-800.webp"
                      srcSet="assets/dipkop/day-1400-480.webp 480w, assets/dipkop/day-1400-800.webp 800w, assets/dipkop/day-1400-1200.webp 1200w"
                      sizes="(max-width: 719px) 70vw, 23vw"
                      alt="A café table with a laptop, a book and an iced latte among green plants"
                      width={1200}
                      height={1500}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="mo-meta">
                    <time dateTime="14:00">14:00</time>
                    <h3>Slow afternoon</h3>
                    <p>
                      Laptops, paperbacks and long conversations at a corner
                      table among the plants.
                    </p>
                  </div>
                </li>

                <li className="mo">
                  <figure>
                    <img
                      src="assets/dipkop/day-1700-800.webp"
                      srcSet="assets/dipkop/day-1700-480.webp 480w, assets/dipkop/day-1700-800.webp 800w, assets/dipkop/day-1700-1200.webp 1200w"
                      sizes="(max-width: 719px) 70vw, 23vw"
                      alt="Golden evening light falling across plants and a glass of iced coffee"
                      width={1200}
                      height={1500}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="mo-meta">
                    <time dateTime="17:00">17:00</time>
                    <h3>Golden hour</h3>
                    <p>
                      Low sun on the leaves, an iced coffee in hand, and the day
                      finally easing.
                    </p>
                  </div>
                </li>

                <li className="mo">
                  <figure>
                    <img
                      src="assets/dipkop/day-2000-800.webp"
                      srcSet="assets/dipkop/day-2000-480.webp 480w, assets/dipkop/day-2000-800.webp 800w, assets/dipkop/day-2000-1200.webp 1200w"
                      sizes="(max-width: 719px) 70vw, 23vw"
                      alt="A warmly lit café table with a lamp and a cup of coffee at night"
                      width={1200}
                      height={1500}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="mo-meta">
                    <time dateTime="20:00">20:00</time>
                    <h3>The last cup</h3>
                    <p>
                      Warm lamps, a quiet room and one more drink before heading
                      home.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* 4. Gallery */}
        <section className="gl" id="gallery" aria-labelledby="gl-title">
          <div className="lines" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="wrap sec-head">
            <p className="label">
              <b>03</b> Gallery
            </p>
            <h2 id="gl-title">A visual diary of slow afternoons.</h2>
            <div className="side">
              <p>
                Small details, big green leaves and the quiet moments in
                between.
              </p>
            </div>
          </div>

          {/* SAMPLE: replace gallery captions and alt texts */}
          <ul className="gl-grid">
            <li className="gl-1">
              <figure>
                <div className="gl-img">
                  <img
                    src="assets/dipkop/gl-1-1400.webp"
                    srcSet="assets/dipkop/gl-1-800.webp 800w, assets/dipkop/gl-1-1400.webp 1400w"
                    sizes="(max-width: 719px) 100vw, 45vw"
                    alt="Morning window light falling across a DIPKOP coffee table"
                    width={1400}
                    height={1750}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span>01</span>
                  <span>Morning light</span>
                </figcaption>
              </figure>
            </li>

            <li className="gl-2">
              <figure>
                <div className="gl-img">
                  <img
                    src="assets/dipkop/gl-2-1400.webp"
                    srcSet="assets/dipkop/gl-2-800.webp 800w, assets/dipkop/gl-2-1400.webp 1400w"
                    sizes="(max-width: 719px) 100vw, 45vw"
                    alt="Freshly whisked matcha in a ceramic bowl at DIPKOP"
                    width={1400}
                    height={1400}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span>02</span>
                  <span>Matcha, whisked</span>
                </figcaption>
              </figure>
            </li>

            <li className="gl-3">
              <figure>
                <div className="gl-img">
                  <img
                    src="assets/dipkop/gl-3-1400.webp"
                    srcSet="assets/dipkop/gl-3-800.webp 800w, assets/dipkop/gl-3-1400.webp 1400w"
                    sizes="(max-width: 719px) 100vw, 45vw"
                    alt="Dark green botanical leaves inside the DIPKOP café"
                    width={1400}
                    height={1867}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span>03</span>
                  <span>Leaves</span>
                </figcaption>
              </figure>
            </li>

            <li className="gl-4">
              <figure>
                <div className="gl-img">
                  <img
                    src="assets/dipkop/gl-4-1400.webp"
                    srcSet="assets/dipkop/gl-4-800.webp 800w, assets/dipkop/gl-4-1400.webp 1400w"
                    sizes="(max-width: 719px) 100vw, 45vw"
                    alt="The DIPKOP espresso and matcha bar"
                    width={1400}
                    height={1120}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span>04</span>
                  <span>The bar</span>
                </figcaption>
              </figure>
            </li>

            <li className="gl-5">
              <figure>
                <div className="gl-img">
                  <img
                    src="assets/dipkop/gl-5-1400.webp"
                    srcSet="assets/dipkop/gl-5-800.webp 800w, assets/dipkop/gl-5-1400.webp 1400w"
                    sizes="(max-width: 719px) 100vw, 45vw"
                    alt="A quiet window seat surrounded by greenery at DIPKOP"
                    width={1400}
                    height={875}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span>05</span>
                  <span>Window seat</span>
                </figcaption>
              </figure>
            </li>

            <li className="gl-6">
              <figure>
                <div className="gl-img">
                  <img
                    src="assets/dipkop/gl-6-1400.webp"
                    srcSet="assets/dipkop/gl-6-800.webp 800w, assets/dipkop/gl-6-1400.webp 1400w"
                    sizes="(max-width: 719px) 100vw, 45vw"
                    alt="Detail of a DIPKOP drink under warm evening lamps"
                    width={1400}
                    height={1867}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span>06</span>
                  <span>Last cup</span>
                </figcaption>
              </figure>
            </li>

            <li className="gl-quote">
              <p>Every cup is a small pause.</p>
            </li>
          </ul>
        </section>

        {/* 5. Visit */}
        <section className="vs" id="visit" aria-labelledby="vs-title">
          <div className="lines" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="wrap sec-head">
            <p className="label">
              <b>04</b> Location
            </p>
            <h2 id="vs-title">Come in for a slow cup.</h2>
            <div className="side">
              <p>
                Pick a day to see the hours and how the room usually feels. Then
                find us on the map.
              </p>
            </div>
          </div>

          {/* SAMPLE: replace opening hours, crowd levels and notes */}
          <div className="vs-board" role="tablist" aria-label="Days of the week">
            {DAYS.map((d, idx) => (
              <button
                key={d.day}
                type="button"
                role="tab"
                id={`vs-${idx + 1}`}
                aria-controls="vs-panel"
                aria-selected={idx === 0 ? "true" : "false"}
                tabIndex={idx === 0 ? 0 : -1}
                style={{ ["--v" as string]: d.pct }}
                aria-label={`${d.day}: open ${d.opens}–${d.closes}, usually ${d.crowd}`}
              >
                <span className="pct">{d.range}</span>
                <span className="bar">
                  <i />
                </span>
                <span className="m">{d.short}</span>
                <span className="t">{d.crowd}</span>
              </button>
            ))}
          </div>

          <div
            className="wrap vs-panel"
            role="tabpanel"
            id="vs-panel"
            aria-labelledby="vs-1"
            tabIndex={0}
          >
            <div className="vs-mbox">
              <p className="vs-day">Monday</p>
            </div>
            <div className="vs-info">
              <p className="vs-note">
                A quiet start to the week. Easy to find a table by the window.
              </p>
              <dl className="vs-facts">
                <div>
                  <dt>Opens</dt>
                  <dd>09:00</dd>
                </div>
                <div>
                  <dt>Closes</dt>
                  <dd>22:00</dd>
                </div>
                <div>
                  <dt>Usually</dt>
                  <dd>Calm</dd>
                </div>
                <div>
                  <dt>Best for</dt>
                  <dd>Working</dd>
                </div>
              </dl>
              <a className="more" href="#vs-find">
                <span className="vs-plan-label">
                  Plan your visit on Monday
                </span>
                <svg className="ico" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </div>

          <div className="wrap vs-loc" id="vs-find">
            <div className="vs-map">
              <iframe
                title="Map showing DIPKOP Coffee & Matcha, Jl. Kembang Beji No. 56, Depok"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Jl.+Kembang+Beji+No.+56,+Depok&output=embed"
              />
            </div>

            <div className="vs-addr">
              <h3>Find us</h3>
              <address>
                Jl. Kembang Beji No. 56
                <br />
                Beji, Kota Depok, Jawa Barat
                <br />
                Indonesia · Sel–Min, 10:00–00:00 WIB
              </address>
              <div className="vs-actions">
                <a
                  className="pill ink"
                  href="https://api.whatsapp.com/send/?phone=6281510888556&text&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Reservasi Sekarang
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-ne" />
                  </svg>
                </a>
                <a
                  className="more"
                  href="https://www.google.com/maps/dir/?api=1&destination=Jl.+Kembang+Beji+No.+56,+Depok"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-ne" />
                  </svg>
                </a>
                <a
                  className="more"
                  href="https://www.instagram.com/dipkop.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @dipkop.id
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-ne" />
                  </svg>
                </a>
                <a
                  className="more"
                  href="https://linktr.ee/dipkop.id"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Linktree
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-arrow-ne" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="ft">
        <div className="ft-scene" aria-hidden="true">
          <div className="frame">
            <picture>
              <source
                media="(max-aspect-ratio: 3/4)"
                srcSet="assets/dipkop/night-p-800.webp 800w, assets/dipkop/night-p-1211.webp 1211w"
                sizes="max(100vw, 78.84vh)"
              />
              <img
                className="L night"
                alt=""
                src="assets/dipkop/night-1800.webp"
                srcSet="assets/dipkop/night-1200.webp 1200w, assets/dipkop/night-1800.webp 1800w, assets/dipkop/night-2752.webp 2752w"
                sizes="max(100vw, 179.17vh)"
                width={2752}
                height={1536}
                loading="lazy"
                decoding="async"
              />
            </picture>

            <p className="word">DIPKOP</p>

            <picture>
              <source
                media="(max-aspect-ratio: 3/4)"
                srcSet="assets/dipkop/night-ridge-p-800.webp 800w, assets/dipkop/night-ridge-p-1211.webp 1211w"
                sizes="max(100vw, 78.84vh)"
              />
              <img
                className="L ridge"
                alt=""
                src="assets/dipkop/night-ridge-1800.webp"
                srcSet="assets/dipkop/night-ridge-1200.webp 1200w, assets/dipkop/night-ridge-1800.webp 1800w, assets/dipkop/night-ridge-2752.webp 2752w"
                sizes="max(100vw, 179.17vh)"
                width={2752}
                height={1536}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        </div>

        <div className="ft-top">
          <div className="ft-brand">
            {/* official logo from dipkoplogo.jpg */}
            <p className="brand">
              <img
                src="/images/dipkop-logo.png"
                alt="DIPKOP Coffee & Matcha"
                height={42}
              />
            </p>
            <p className="about">
              A calm green corner for coffee, matcha and the moments in between.
            </p>
          </div>

          <div className="ft-col">
            <h2>Explore</h2>
            <ul>
              <li>
                <a href="#story">Our Story</a>
              </li>
              <li>
                <a href="#menu">Menu</a>
              </li>
              <li>
                <a href="#gallery">Gallery</a>
              </li>
              <li>
                <a href="#visit">Location</a>
              </li>
            </ul>
          </div>

          <div className="ft-col">
            <h2>Visit</h2>
            <ul>
              <li>
                <a
                  href="https://api.whatsapp.com/send/?phone=6281510888556&text&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Reservasi WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Jl.+Kembang+Beji+No.+56,+Depok"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
              </li>
              <li>
                <a href="#visit">Sel–Min, 10:00–00:00</a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/dipkop.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @dipkop.id
                </a>
              </li>
            </ul>
          </div>

          <div className="ft-cta">
            <p>No. 1 Work From Cafe Experience di Indonesia.</p>
            <a
              className="pill"
              href="https://www.google.com/maps/dir/?api=1&destination=Jl.+Kembang+Beji+No.+56,+Depok"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
              <svg className="ico" aria-hidden="true">
                <use href="#i-arrow-ne" />
              </svg>
            </a>
          </div>
        </div>

        <div className="ft-bottom">
          <span>© 2026 DIPKOP Coffee &amp; Matcha · Beji, Depok</span>
          <nav aria-label="Social and map">
            <a
              href="https://www.instagram.com/dipkop.id/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://linktr.ee/dipkop.id"
              target="_blank"
              rel="noopener noreferrer"
            >
              Linktree
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Jl.+Kembang+Beji+No.+56,+Depok"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Maps
            </a>
          </nav>
          <a href="#home">
            Back to the top
            <svg className="ico up" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}
