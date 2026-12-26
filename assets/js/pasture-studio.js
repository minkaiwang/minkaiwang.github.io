/* Scholar × Creator Pixel Almanac Interactive Engine
   - Legacy hash redirect (/#publications -> /cv/#publications)
   - Global '/' archive search shortcut
   - Hero Pixel Field-Postcard (5 tactile year stamps, directional brush wash, hover soft-light, Day/Night sync)
   - Homepage Inline Publication Filter (Selected / First-Co-first / 2026 / All 13)
   - Homepage Inline Works Track Filter (All / Indie Games / Platforms)
   - Independent Lab-Notebook Output Pulse SVG Chart (Cum / Annual, crosshair scrub, synced softly with postcard)
   - Native <dialog> cotton-paper modals + clipboard copy
   - /journey/ chapter spy tabs
   - /works/ 46-entry instant search & category filter
*/
(function () {
  "use strict";

  const isEn = (document.documentElement.lang || "").toLowerCase().startsWith("en");
  const reducedMotionMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function isMotionActive() {
    if (reducedMotionMQ && reducedMotionMQ.matches) return false;
    const m = document.documentElement.dataset.motion;
    return m !== "paused" && m !== "reduced";
  }
  function isMusicPlaying() {
    const w = document.querySelector(".music-widget");
    return !!(w && w.dataset.state === "playing");
  }

  // =========================================================================
  // 0B. Shared 16-bit Pixel Storybook Seasonal Atmosphere Engine
  //     (Powers Home Panorama, /journey/ 5 Seasonal Plates, & Watercolor Margins)
  // =========================================================================
  function createSeasonState(season, w, h, isNight, scale) {
    const mobile = window.innerWidth <= 720;
    const density = (scale || 1) * (mobile ? 0.52 : 1);
    const pts = [];
    const effective = (season === "meadow" && isNight) ? "meadow-night" : season;

    if (effective === "meadow") {
      // Sunlit golden dust motes + drifting dandelion seeds + 2-3 fluttering pixel butterflies
      const motes = Math.max(8, Math.round(16 * density));
      for (let i = 0; i < motes; i++) {
        pts.push({
          kind: "mote",
          x: Math.random() * w,
          y: Math.random() * h,
          vx: 0.14 + Math.random() * 0.22,
          vy: -0.08 - Math.random() * 0.16,
          s: i % 3 === 0 ? 3 : 2,
          ph: Math.random() * Math.PI * 2,
          spd: 0.035 + Math.random() * 0.03
        });
      }
      const seeds = Math.max(4, Math.round(9 * density));
      for (let i = 0; i < seeds; i++) {
        pts.push({
          kind: "dandelion",
          x: Math.random() * w,
          y: Math.random() * h * 0.82,
          vx: 0.34 + Math.random() * 0.38,
          vy: -0.06 + Math.random() * 0.18,
          s: 2,
          ph: Math.random() * Math.PI * 2,
          spd: 0.042 + Math.random() * 0.025
        });
      }
      const bflies = mobile ? 1 : Math.max(2, Math.round(3 * (scale || 1)));
      for (let i = 0; i < bflies; i++) {
        pts.push({
          kind: "butterfly",
          x: w * (0.14 + Math.random() * 0.72),
          y: h * (0.24 + Math.random() * 0.50),
          vx: (i % 2 === 0 ? 1 : -1) * (0.52 + Math.random() * 0.36),
          vy: 0,
          ph: Math.random() * Math.PI * 2,
          flap: Math.random() * Math.PI * 2,
          tint: i % 3 === 0 ? "#ffd84d" : i % 3 === 1 ? "#fff4c8" : "#ffb774"
        });
      }
    } else if (effective === "meadow-night") {
      // Glowing pixel fireflies + twinkling sky stars + occasional shooting star
      const flies = Math.max(9, Math.round(18 * density));
      for (let i = 0; i < flies; i++) {
        pts.push({
          kind: "firefly",
          x: Math.random() * w,
          y: h * 0.22 + Math.random() * h * 0.72,
          vx: (Math.random() - 0.5) * 0.32,
          vy: -0.10 - Math.random() * 0.22,
          ph: Math.random() * Math.PI * 2,
          spd: 0.045 + Math.random() * 0.035,
          mint: i % 4 === 0
        });
      }
      const stars = Math.max(8, Math.round(16 * density));
      for (let i = 0; i < stars; i++) {
        pts.push({
          kind: "star",
          x: Math.random() * w,
          y: Math.random() * h * 0.44,
          s: i % 3 === 0 ? 2 : 1,
          ph: Math.random() * Math.PI * 2,
          spd: 0.04 + Math.random() * 0.04
        });
      }
    } else if (effective === "canal") {
      // Rising dusk lantern embers + shimmering canal water glints
      const lanterns = Math.max(8, Math.round(16 * density));
      for (let i = 0; i < lanterns; i++) {
        pts.push({
          kind: "lantern",
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -0.24 - Math.random() * 0.30,
          s: i % 4 === 0 ? 4 : 3,
          ph: Math.random() * Math.PI * 2,
          spd: 0.045 + Math.random() * 0.03
        });
      }
      const glints = Math.max(6, Math.round(13 * density));
      for (let i = 0; i < glints; i++) {
        pts.push({
          kind: "glint",
          x: Math.random() * w,
          y: h * 0.64 + Math.random() * h * 0.32,
          w: 6 + (i % 4) * 3,
          ph: Math.random() * Math.PI * 2,
          spd: 0.055 + Math.random() * 0.04
        });
      }
    } else if (effective === "bamboo") {
      // Diagonal drifting 2-tone pixel bamboo leaves + soft jade sun flecks
      const leaves = Math.max(8, Math.round(16 * density));
      for (let i = 0; i < leaves; i++) {
        pts.push({
          kind: "bamboo",
          x: Math.random() * w,
          y: Math.random() * h,
          vx: -0.42 - Math.random() * 0.42,
          vy: 0.32 + Math.random() * 0.38,
          s: 2 + (i % 2),
          ph: Math.random() * Math.PI * 2,
          spd: 0.05 + Math.random() * 0.03
        });
      }
      const flecks = Math.max(4, Math.round(8 * density));
      for (let i = 0; i < flecks; i++) {
        pts.push({
          kind: "mote",
          x: Math.random() * w,
          y: Math.random() * h,
          vx: -0.10,
          vy: 0.06,
          s: 2,
          ph: Math.random() * Math.PI * 2,
          spd: 0.035,
          jade: true
        });
      }
    } else if (effective === "sakura") {
      // Swaying 2-tone stepped pixel sakura petals
      const petals = Math.max(11, Math.round(22 * density));
      for (let i = 0; i < petals; i++) {
        pts.push({
          kind: "sakura",
          x: Math.random() * w,
          y: Math.random() * h,
          vx: -0.36 - Math.random() * 0.42,
          vy: 0.34 + Math.random() * 0.42,
          s: i % 3 === 0 ? 3 : 2,
          ph: Math.random() * Math.PI * 2,
          spd: 0.05 + Math.random() * 0.035,
          deep: i % 3 === 0
        });
      }
    } else {
      // 2018 Starry Outpost: twinkling pixel cross-stars + outpost sparks + shooting stars
      const stars = Math.max(12, Math.round(24 * density));
      for (let i = 0; i < stars; i++) {
        pts.push({
          kind: "star",
          x: Math.random() * w,
          y: Math.random() * h * 0.68,
          s: i % 4 === 0 ? 2 : 1,
          ph: Math.random() * Math.PI * 2,
          spd: 0.04 + Math.random() * 0.05
        });
      }
      const sparks = Math.max(4, Math.round(7 * density));
      for (let i = 0; i < sparks; i++) {
        pts.push({
          kind: "lantern",
          x: w * (0.2 + Math.random() * 0.6),
          y: h * (0.62 + Math.random() * 0.36),
          vx: (Math.random() - 0.5) * 0.25,
          vy: -0.22 - Math.random() * 0.24,
          s: 2,
          ph: Math.random() * Math.PI * 2,
          spd: 0.06
        });
      }
    }

    return {
      season,
      effective,
      isNight: !!isNight,
      w,
      h,
      pts,
      meteor: null,
      nextMeteorAt: performance.now() + 2600 + Math.random() * 3200
    };
  }

  function stepAndDrawSeason(ctx, st, ts, pointer) {
    ctx.clearRect(0, 0, st.w, st.h);
    ctx.imageSmoothingEnabled = false;

    const hasPtr = pointer && pointer.active;
    const px = hasPtr ? pointer.x : -999;
    const py = hasPtr ? pointer.y : -999;

    for (let i = 0; i < st.pts.length; i++) {
      const p = st.pts[i];
      p.ph += p.spd || 0.05;

      if (p.kind === "star") {
        const a = 0.22 + 0.72 * (0.5 + 0.5 * Math.sin(p.ph));
        const rx = Math.round(p.x);
        const ry = Math.round(p.y);
        ctx.fillStyle = `rgba(255, 249, 224, ${a.toFixed(2)})`;
        ctx.fillRect(rx, ry, 2, 2);
        if (p.s > 1 && a > 0.55) {
          ctx.fillStyle = `rgba(255, 246, 206, ${(a * 0.65).toFixed(2)})`;
          ctx.fillRect(rx - 2, ry, 6, 2);
          ctx.fillRect(rx, ry - 2, 2, 6);
        }
        continue;
      }

      if (p.kind === "glint") {
        const a = 0.08 + 0.52 * Math.max(0, Math.sin(p.ph));
        ctx.fillStyle = `rgba(255, 224, 146, ${a.toFixed(2)})`;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.w, 2);
        continue;
      }

      if (p.kind === "butterfly") {
        p.flap += 0.24;
        p.x += p.vx;
        p.y += Math.sin(p.ph * 1.4) * 0.62;
        if (p.x < -20) { p.x = st.w + 14; p.y = st.h * (0.22 + Math.random() * 0.50); }
        if (p.x > st.w + 20) { p.x = -14; p.y = st.h * (0.22 + Math.random() * 0.50); }
        const rx = Math.round(p.x);
        const ry = Math.round(p.y);
        const open = Math.sin(p.flap) > 0;
        // Soft warm shadow rim for crisp legibility against bright sunlit sky
        ctx.fillStyle = "rgba(74, 52, 24, 0.38)";
        if (open) {
          ctx.fillRect(rx - 6, ry - 3, 5, 5);
          ctx.fillRect(rx + 2, ry - 3, 5, 5);
        } else {
          ctx.fillRect(rx - 3, ry - 4, 3, 6);
          ctx.fillRect(rx + 1, ry - 4, 3, 6);
        }
        ctx.fillStyle = p.tint;
        if (open) {
          ctx.fillRect(rx - 5, ry - 3, 4, 3);
          ctx.fillRect(rx + 2, ry - 3, 4, 3);
          ctx.fillRect(rx - 4, ry + 1, 3, 2);
          ctx.fillRect(rx + 2, ry + 1, 3, 2);
        } else {
          ctx.fillRect(rx - 2, ry - 4, 2, 5);
          ctx.fillRect(rx + 1, ry - 4, 2, 5);
        }
        ctx.fillStyle = "rgba(58, 40, 18, 0.88)";
        ctx.fillRect(rx, ry - 2, 1, 5);
        continue;
      }

      // Apply subtle localized pointer breeze swirl on interactive Home panorama
      let bvx = 0;
      let bvy = 0;
      if (hasPtr) {
        const dx = p.x - px;
        const dy = p.y - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < 9600 && d2 > 4) {
          const push = (1 - Math.sqrt(d2) / 98) * 1.15;
          bvx = (dx / Math.sqrt(d2)) * push + (pointer.vx || 0) * 0.08;
          bvy = (dy / Math.sqrt(d2)) * push * 0.65;
        }
      }

      p.x += p.vx + Math.sin(p.ph) * (p.kind === "sakura" ? 0.45 : 0.24) + bvx;
      p.y += p.vy + bvy;

      if (p.x < -12) p.x = st.w + 8;
      if (p.x > st.w + 12) p.x = -8;
      if (p.y < -12) p.y = st.h + 8;
      if (p.y > st.h + 12) p.y = -8;

      const rx = Math.round(p.x);
      const ry = Math.round(p.y);
      const pulse = 0.5 + 0.5 * Math.sin(p.ph);

      if (p.kind === "mote") {
        const a = 0.34 + 0.46 * pulse;
        ctx.fillStyle = p.jade
          ? `rgba(182, 238, 178, ${(a * 0.38).toFixed(2)})`
          : `rgba(255, 232, 148, ${(a * 0.34).toFixed(2)})`;
        ctx.fillRect(rx - 2, ry - 2, p.s + 4, p.s + 4);
        ctx.fillStyle = p.jade
          ? `rgba(218, 252, 212, ${a.toFixed(2)})`
          : `rgba(255, 248, 206, ${a.toFixed(2)})`;
        ctx.fillRect(rx, ry, p.s, p.s);
      } else if (p.kind === "dandelion") {
        const a = 0.68 + 0.28 * pulse;
        ctx.fillStyle = `rgba(116, 100, 68, ${(a * 0.26).toFixed(2)})`;
        ctx.fillRect(rx - 2, ry - 3, 5, 4);
        ctx.fillStyle = `rgba(255, 253, 244, ${a.toFixed(2)})`;
        ctx.fillRect(rx - 2, ry - 2, 5, 2);
        ctx.fillRect(rx - 1, ry - 3, 3, 1);
        ctx.fillStyle = `rgba(210, 198, 166, ${(a * 0.84).toFixed(2)})`;
        ctx.fillRect(rx, ry, 1, 3);
        ctx.fillRect(rx - 1, ry + 2, 1, 2);
      } else if (p.kind === "firefly") {
        const a = 0.24 + 0.72 * pulse;
        const glow = p.mint ? "142, 242, 192" : "255, 216, 98";
        const core = p.mint ? "214, 255, 232" : "255, 249, 214";
        ctx.fillStyle = `rgba(${glow}, ${(a * 0.28).toFixed(2)})`;
        ctx.fillRect(rx - 3, ry - 3, 8, 8);
        ctx.fillStyle = `rgba(${glow}, ${(a * 0.58).toFixed(2)})`;
        ctx.fillRect(rx - 1, ry - 1, 4, 4);
        ctx.fillStyle = `rgba(${core}, ${a.toFixed(2)})`;
        ctx.fillRect(rx, ry, 2, 2);
      } else if (p.kind === "lantern") {
        const a = 0.42 + 0.48 * pulse;
        ctx.fillStyle = `rgba(255, 170, 64, ${(a * 0.32).toFixed(2)})`;
        ctx.fillRect(rx - 2, ry - 2, p.s + 4, p.s + 4);
        ctx.fillStyle = `rgba(255, 196, 88, ${a.toFixed(2)})`;
        ctx.fillRect(rx, ry, p.s, p.s);
        ctx.fillStyle = `rgba(255, 248, 212, ${a.toFixed(2)})`;
        ctx.fillRect(rx, ry, Math.max(1, p.s - 1), Math.max(1, p.s - 1));
      } else if (p.kind === "bamboo") {
        const a = 0.56 + 0.32 * pulse;
        const flip = Math.sin(p.ph) > 0;
        ctx.fillStyle = `rgba(74, 152, 92, ${a.toFixed(2)})`;
        ctx.fillRect(rx, ry, 4, 2);
        ctx.fillRect(rx + (flip ? -2 : 2), ry + 2, 4, 2);
        ctx.fillStyle = `rgba(154, 224, 150, ${(a * 0.9).toFixed(2)})`;
        ctx.fillRect(rx + 1, ry, 2, 1);
      } else if (p.kind === "sakura") {
        const a = 0.66 + 0.30 * pulse;
        const flip = Math.sin(p.ph * 1.2) > 0;
        ctx.fillStyle = p.deep
          ? `rgba(238, 128, 166, ${a.toFixed(2)})`
          : `rgba(248, 168, 196, ${a.toFixed(2)})`;
        ctx.fillRect(rx, ry, p.s + 2, p.s);
        ctx.fillStyle = `rgba(255, 232, 242, ${(a * 0.96).toFixed(2)})`;
        ctx.fillRect(rx + (flip ? p.s : -1), ry + 1, 2, 2);
      }
    }

    // Occasional pixel shooting star on starry night scenes
    if (st.effective === "meadow-night" || st.effective === "stars") {
      if (!st.meteor && ts > st.nextMeteorAt) {
        st.meteor = {
          x: st.w * (0.28 + Math.random() * 0.62),
          y: st.h * (0.06 + Math.random() * 0.20),
          vx: -6.5 - Math.random() * 3.0,
          vy: 2.3 + Math.random() * 1.3,
          life: 1
        };
      }
      if (st.meteor) {
        const m = st.meteor;
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.042;
        if (m.life <= 0) {
          st.meteor = null;
          st.nextMeteorAt = ts + 4200 + Math.random() * 4200;
        } else {
          for (let seg = 0; seg < 6; seg++) {
            const sa = m.life * (1 - seg * 0.16);
            if (sa <= 0) break;
            ctx.fillStyle = `rgba(255, 250, 226, ${sa.toFixed(2)})`;
            ctx.fillRect(
              Math.round(m.x - m.vx * seg * 0.45),
              Math.round(m.y - m.vy * seg * 0.45),
              seg === 0 ? 3 : 2,
              seg === 0 ? 3 : 2
            );
          }
        }
      }
    }
  }

  // =========================================================================
  // 0C. Watercolor ZJU Campus Margins Ambient Breeze (Strictly Outside Folio!)
  // =========================================================================
  (function initMarginAmbient() {
    const canvas = document.getElementById("margin-ambient-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let sheetLeft = 0;
    let sheetRight = 0;
    let leaves = [];
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    let rafId = 0;
    let lastTick = 0;

    function seedMargin() {
      const isNight = document.documentElement.dataset.theme === "night";
      leaves = [];
      const count = isNight ? 18 : 16;
      for (let i = 0; i < count; i++) {
        const onLeft = i % 2 === 0;
        const bandW = Math.max(40, onLeft ? sheetLeft : (W - sheetRight));
        const x = onLeft ? Math.random() * bandW : sheetRight + Math.random() * bandW;
        leaves.push({
          onLeft,
          x,
          y: Math.random() * H,
          vx: isNight ? (Math.random() - 0.5) * 0.25 : (onLeft ? 0.16 : -0.16) + (Math.random() - 0.5) * 0.14,
          vy: isNight ? -0.14 - Math.random() * 0.20 : 0.30 + Math.random() * 0.34,
          ph: Math.random() * Math.PI * 2,
          spd: 0.032 + Math.random() * 0.025,
          size: i % 3 === 0 ? 4 : 3,
          tone: i % 3
        });
      }
    }

    function resizeMargin() {
      W = window.innerWidth;
      H = window.innerHeight;
      const bodyRect = document.body.getBoundingClientRect();
      sheetLeft = Math.max(0, Math.floor(bodyRect.left));
      sheetRight = Math.min(W, Math.ceil(bodyRect.right));
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (W > 1280) seedMargin();
    }

    function drawMargin(ts) {
      rafId = 0;
      if (document.hidden || !isMotionActive() || W <= 1280 || (sheetLeft < 24 && W - sheetRight < 24)) {
        ctx.clearRect(0, 0, W, H);
        return;
      }
      if (ts - lastTick >= 33) {
        lastTick = ts;
        const isNight = document.documentElement.dataset.theme === "night";
        scrollBoost *= 0.88;

        ctx.clearRect(0, 0, W, H);
        ctx.save();
        // Clip strictly to the left & right watercolor wings — zero pixels ever cross onto the cotton-paper folio!
        ctx.beginPath();
        if (sheetLeft > 0) ctx.rect(0, 0, sheetLeft, H);
        if (W - sheetRight > 0) ctx.rect(sheetRight, 0, W - sheetRight, H);
        ctx.clip();
        ctx.imageSmoothingEnabled = false;

        for (let i = 0; i < leaves.length; i++) {
          const p = leaves[i];
          p.ph += p.spd;
          p.x += p.vx + Math.sin(p.ph) * 0.28;
          p.y += p.vy + scrollBoost;

          const minX = p.onLeft ? -10 : sheetRight - 6;
          const maxX = p.onLeft ? sheetLeft + 6 : W + 10;
          if (p.y > H + 12) { p.y = -10; p.x = minX + 12 + Math.random() * Math.max(20, maxX - minX - 24); }
          if (p.y < -12) { p.y = H + 10; p.x = minX + 12 + Math.random() * Math.max(20, maxX - minX - 24); }
          if (p.x < minX) p.x = maxX - 6;
          if (p.x > maxX) p.x = minX + 6;

          // Softly feather opacity near the cotton-paper rim so leaves glide gently under the folio edge
          const distEdge = p.onLeft ? (sheetLeft - p.x) : (p.x - sheetRight);
          const edgeFade = Math.max(0, Math.min(1, distEdge / 20));
          const pulse = 0.5 + 0.5 * Math.sin(p.ph);
          const rx = Math.round(p.x);
          const ry = Math.round(p.y);

          if (isNight) {
            const a = (0.22 + 0.66 * pulse) * edgeFade;
            const col = p.tone === 0 ? "132, 232, 184" : "248, 206, 98";
            ctx.fillStyle = `rgba(${col}, ${(a * 0.28).toFixed(2)})`;
            ctx.fillRect(rx - 3, ry - 3, 8, 8);
            ctx.fillStyle = `rgba(${col}, ${a.toFixed(2)})`;
            ctx.fillRect(rx, ry, 2, 2);
          } else {
            const a = (0.58 + 0.32 * pulse) * edgeFade;
            // Autumn ZJU ginkgo-gold & warm terracotta-apricot pixel leaves with subtle stem
            const colors = ["216, 158, 42", "202, 118, 44", "236, 190, 78"];
            ctx.fillStyle = `rgba(${colors[p.tone]}, ${a.toFixed(2)})`;
            const flip = Math.sin(p.ph * 1.1) > 0;
            ctx.fillRect(rx, ry, p.size + 2, p.size);
            ctx.fillRect(rx + (flip ? 2 : -2), ry + 2, p.size + 1, p.size - 1);
            ctx.fillStyle = `rgba(138, 84, 32, ${(a * 0.65).toFixed(2)})`;
            ctx.fillRect(rx + (flip ? 1 : p.size + 1), ry - 1, 1, 2);
          }
        }
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(drawMargin);
    }

    function ensureMarginLoop() {
      if (!rafId && !document.hidden && isMotionActive() && W > 1280) {
        rafId = window.requestAnimationFrame(drawMargin);
      } else if (!isMotionActive()) {
        ctx.clearRect(0, 0, W, H);
      }
    }

    resizeMargin();
    ensureMarginLoop();
    window.addEventListener("resize", () => { resizeMargin(); ensureMarginLoop(); }, { passive: true });
    window.addEventListener("scroll", () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-1.6, Math.min(1.6, -dy * 0.035));
    }, { passive: true });
    document.addEventListener("visibilitychange", ensureMarginLoop);
    document.documentElement.addEventListener("homepage:motionchange", ensureMarginLoop);
    new MutationObserver(() => { seedMargin(); ensureMarginLoop(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  })();

  // =========================================================================
  // 0D. Whisper-Thin Reading Progress Hairline along Masthead Bottom Edge
  // =========================================================================
  (function initReadingProgress() {
    const bar = document.getElementById("almanac-progress");
    if (!bar) return;
    let queued = false;
    function syncProgress() {
      queued = false;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 120 || window.scrollY < 24) {
        bar.classList.remove("is-visible");
        bar.style.setProperty("--read-pct", "0");
        return;
      }
      const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      bar.style.setProperty("--read-pct", pct.toFixed(4));
      bar.classList.add("is-visible");
    }
    function queueSync() {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(syncProgress);
      }
    }
    syncProgress();
    window.addEventListener("scroll", queueSync, { passive: true });
    window.addEventListener("resize", queueSync, { passive: true });
  })();

  // 0. Legacy bookmark compatibility: /#publications etc. -> /cv/#publications
  const legacyHashes = new Set([
    "#experience", "#publications", "#projects", "#projects-live", "#projects-indie",
    "#projects-wip", "#grants", "#services", "#awards", "#teaching",
    "#waiting-for-an-egg", "#word-egg-workshop", "#sanguo-sandtable", "#gamelearn-prism",
    "#egg-review", "#wip-cameragame", "#wip-ailab", "#wip-lifequest", "#wip-esporter", "#wip-ag-sim"
  ]);
  const pathClean = window.location.pathname.replace(/index\.html$/, "");
  if ((pathClean === "/" || pathClean === "/en/") && window.location.hash && legacyHashes.has(window.location.hash)) {
    const cvBase = pathClean === "/en/" ? "/en/cv/" : "/cv/";
    window.location.replace(cvBase + window.location.hash);
    return;
  }

  // Global '/' shortcut to jump to /works/?search=1 when not typing
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "/" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    const searchInput = document.getElementById("works-search-input");
    if (searchInput) {
      ev.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else {
      ev.preventDefault();
      window.location.href = isEn ? "/en/works/?search=1" : "/works/?search=1";
    }
  });

  // =========================================================================
  // 1. Homepage Interactive Modules (Postcard, Papers, Works, Pulse, Modals)
  // =========================================================================
  const dataEl = document.getElementById("pasture-hub-data");
  if (dataEl) {
    let hub = null;
    try {
      hub = JSON.parse(dataEl.textContent);
    } catch (e) {
      hub = null;
    }

    // 1A. Homepage Papers Inline Filter (Impact-ranked for Selected, Chrono for Lead/2026/All)
    const paperList = document.getElementById("home-paper-list");
    const paperBtns = Array.from(document.querySelectorAll("[data-paper-filter]"));
    const paperRows = Array.from(document.querySelectorAll("#home-paper-list .paper-entry"));
    if (paperList && paperBtns.length && paperRows.length) {
      function filterPapers(mode) {
        const sorted = paperRows.slice().sort((a, b) => {
          if (mode === "featured") {
            return (parseInt(a.dataset.featuredRank, 10) || 99) - (parseInt(b.dataset.featuredRank, 10) || 99);
          }
          return (parseInt(a.dataset.chronoIdx, 10) || 0) - (parseInt(b.dataset.chronoIdx, 10) || 0);
        });
        let shownIdx = 0;
        sorted.forEach((row) => {
          let show = true;
          const tier = row.dataset.tier || "core";
          if (mode === "featured") show = row.dataset.featured === "true";
          else if (mode === "core") show = tier === "core";
          else if (mode === "general") show = tier === "general";
          else if (mode === "lead") show = row.dataset.lead === "true";
          else if (mode === "2026") show = row.dataset.year === "2026";
          row.hidden = !show;
          row.classList.remove("is-filter-in");
          if (show) {
            row.classList.add("is-revealed");
            if (isMotionActive()) {
              row.style.setProperty("--filter-delay", Math.min(220, shownIdx * 32) + "ms");
              void row.offsetWidth;
              row.classList.add("is-filter-in");
              shownIdx += 1;
            }
          }
          paperList.appendChild(row);
        });
      }
      paperBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.paperFilter || "featured";
          paperBtns.forEach((b) => {
            const act = b === btn;
            b.classList.toggle("is-active", act);
            b.setAttribute("aria-selected", String(act));
          });
          filterPapers(mode);
        });
      });
    }

    // 1B. Homepage Works Category Filter (Selected 6 | Live 7 | Indie 4 | WIP 7 | All 18)
    const workBtns = Array.from(document.querySelectorAll("[data-work-filter]"));
    const workCards = Array.from(document.querySelectorAll("#home-works-grid .work-card"));
    if (workBtns.length && workCards.length) {
      workBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.workFilter || "featured";
          workBtns.forEach((b) => {
            const act = b === btn;
            b.classList.toggle("is-active", act);
            b.setAttribute("aria-selected", String(act));
          });
          let shownIdx = 0;
          workCards.forEach((card) => {
            let show = true;
            if (mode === "featured") show = card.dataset.featured === "true";
            else if (mode !== "all") show = card.dataset.group === mode;
            card.hidden = !show;
            card.classList.remove("is-filter-in");
            if (show) {
              card.classList.add("is-revealed");
              if (isMotionActive()) {
                card.style.setProperty("--filter-delay", Math.min(280, shownIdx * 34) + "ms");
                void card.offsetWidth;
                card.classList.add("is-filter-in");
                shownIdx += 1;
              }
            }
          });
        });
      });
    }

    // 1C. Hero Pixel Field-Postcard + Lab-Notebook Pulse Chart
    if (hub && Array.isArray(hub.milestones) && hub.milestones.length) {
      const milestones = hub.milestones;
      let activeMs = 0;
      let frontSlot = "a";
      let unfoldTimer = 0;

      const layers = document.getElementById("yearbook-layers");
      const imgA = document.getElementById("yearbook-img-a");
      const imgB = document.getElementById("yearbook-img-b");
      const yearEl = document.getElementById("yearbook-year");
      const titleEl = document.getElementById("yearbook-title");
      const placeEl = document.getElementById("yearbook-place");
      const plateName = document.getElementById("yearbook-plate-name");
      const canvasEl = document.getElementById("yearbook-canvas");
      const journeyLinkEl = document.getElementById("yearbook-journey-link");
      const prevBtn = document.getElementById("yearbook-prev");
      const nextBtn = document.getElementById("yearbook-next");
      const autoBtn = document.getElementById("yearbook-autoplay");
      const autoFill = document.getElementById("yearbook-progress");
      const stampTabs = Array.from(document.querySelectorAll("[data-ms-idx]"));
      const heroChickBtn = document.getElementById("hero-meadow-chick");
      const heroChickSprite = document.getElementById("hero-chick-sprite");
      const heroChickTip = document.getElementById("hero-chick-tip");
      const heroChickFx = document.getElementById("hero-chick-fx");
      const panoFxCanvas = document.getElementById("panorama-fx-canvas");
      let heroQuoteIdx = 0;

      // Resolve mobile-sized WebP (~45 KB) on narrow viewports & lazy-prefetch only 1 slide ahead after load!
      const prefetchedUrls = new Set();
      function resolveMsImg(ms, isNight) {
        if (!ms) return "";
        if (isNight && ms.image_night) return ms.image_night;
        const src = ms.image || "";
        if (window.innerWidth <= 720 && src.indexOf("/images/milestone-") === 0 && src.endsWith(".webp")) {
          return src.replace(/\.webp$/, "-m.webp");
        }
        return src;
      }
      function prefetchSlide(idx) {
        const total = milestones.length;
        if (!total) return;
        const m = milestones[((idx % total) + total) % total];
        const url = resolveMsImg(m, document.documentElement.dataset.theme === "night");
        if (!url || prefetchedUrls.has(url)) return;
        prefetchedUrls.add(url);
        const pre = new Image();
        pre.decoding = "async";
        pre.src = url;
      }
      const scheduleNextPrefetch = () => {
        window.setTimeout(() => prefetchSlide(activeMs + 1), 2800);
      };
      if (document.readyState === "complete") scheduleNextPrefetch();
      else window.addEventListener("load", scheduleNextPrefetch, { once: true });

      function spawnHeroChickBurst() {
        if (!heroChickFx || !isMotionActive()) return;
        for (let i = 0; i < 7; i++) {
          const sp = document.createElement("span");
          const isEgg = i === 0;
          sp.className = isEgg ? "hero-spark hero-spark--egg" : "hero-spark";
          const ang = (Math.PI * 2 * i) / 7 - Math.PI * 0.5;
          const dist = isEgg ? 34 : 20 + Math.random() * 14;
          sp.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
          sp.style.setProperty("--dy", (Math.sin(ang) * dist - 12).toFixed(1) + "px");
          heroChickFx.appendChild(sp);
          window.setTimeout(() => sp.remove(), 650);
        }
      }

      if (heroChickBtn) {
        heroChickBtn.addEventListener("click", () => {
          heroChickBtn.classList.remove("is-hopping");
          void heroChickBtn.offsetWidth;
          heroChickBtn.classList.add("is-hopping");
          spawnHeroChickBurst();
          window.setTimeout(() => heroChickBtn.classList.remove("is-hopping"), 540);
          const ms = milestones[activeMs];
          if (ms && heroChickTip) {
            const qs = ms.quotes || (isEn ? ms.quotes_en : ms.quotes_zh);
            if (qs && qs.length) {
              heroQuoteIdx = (heroQuoteIdx + 1) % qs.length;
              heroChickTip.textContent = qs[heroQuoteIdx];
              heroChickBtn.classList.add("is-speaking");
              window.clearTimeout(heroChickBtn._tipTimer);
              heroChickBtn._tipTimer = window.setTimeout(() => heroChickBtn.classList.remove("is-speaking"), 3200);
            }
          }
        });
      }

      // Live Seasonal Pixel Atmosphere inside Home Panorama Stage
      let panoState = null;
      let panoVisible = true;
      let panoRaf = 0;
      let panoLastTs = 0;
      let lastHeroNoteAt = 0;
      const panoPointer = { active: false, x: 0, y: 0, vx: 0 };

      function syncPanoramaAtmosphere() {
        if (!panoFxCanvas || !canvasEl) return;
        const w = Math.max(280, Math.round(panoFxCanvas.clientWidth || canvasEl.clientWidth || 1100));
        const h = Math.max(150, Math.round(panoFxCanvas.clientHeight || canvasEl.clientHeight || 460));
        panoFxCanvas.width = w;
        panoFxCanvas.height = h;
        const ms = milestones[activeMs] || { season: "meadow" };
        const isNight = document.documentElement.dataset.theme === "night";
        panoState = createSeasonState(ms.season || "meadow", w, h, isNight, 1.15);
      }

      // Gentle 6.5s Auto-Play Slideshow (2026 -> 2025 -> 2023 -> 2021 -> 2018 -> 2026)
      // Auto-pauses cleanly on hover, off-screen, modal open, hidden tab, or reduced/paused motion
      const AUTO_MS = 6500;
      let autoEnabled = true;
      let autoHoverPaused = false;
      let autoElapsed = 0;
      let autoLastTs = 0;

      function syncAutoBtnUi() {
        if (!autoBtn) return;
        const active = autoEnabled && isMotionActive();
        autoBtn.classList.toggle("is-playing", active);
        autoBtn.setAttribute("aria-pressed", String(active));
        autoBtn.setAttribute("aria-label", active
          ? (isEn ? "Pause auto-play" : "暂停自动播放")
          : (isEn ? "Resume auto-play" : "恢复自动播放"));
        const ic = autoBtn.querySelector("i");
        if (ic) ic.className = active ? "fas fa-pause" : "fas fa-play";
        if (!active && autoFill) autoFill.style.setProperty("--auto-pct", "0");
      }

      if (autoBtn) {
        autoBtn.addEventListener("click", () => {
          autoEnabled = !autoEnabled;
          if (autoEnabled) {
            autoElapsed = 0;
            autoLastTs = performance.now();
          }
          syncAutoBtnUi();
          ensurePanoramaLoop();
        });
        syncAutoBtnUi();
      }
      document.documentElement.addEventListener("homepage:motionchange", syncAutoBtnUi);

      function tickPanoramaFx(ts) {
        panoRaf = 0;
        if (document.hidden || !panoVisible || !isMotionActive() || !panoFxCanvas) {
          autoLastTs = 0;
          if (panoFxCanvas && !isMotionActive()) {
            const c = panoFxCanvas.getContext("2d");
            if (c) c.clearRect(0, 0, panoFxCanvas.width, panoFxCanvas.height);
          }
          return;
        }
        // Advance smooth auto-play progress when active & not hovering / modal-blocked
        const modalOpen = !!document.querySelector("dialog[open]");
        if (autoEnabled && !autoHoverPaused && !modalOpen && milestones.length > 1) {
          if (!autoLastTs) autoLastTs = ts;
          const dt = Math.min(120, Math.max(0, ts - autoLastTs));
          autoLastTs = ts;
          autoElapsed += dt;
          if (autoElapsed >= AUTO_MS) {
            autoElapsed = 0;
            showMilestone(activeMs + 1, true, true);
          }
          if (autoFill) {
            autoFill.style.setProperty("--auto-pct", Math.min(1, autoElapsed / AUTO_MS).toFixed(4));
          }
        } else {
          autoLastTs = ts;
        }
        if (ts - panoLastTs >= 32) {
          panoLastTs = ts;
          if (!panoState) syncPanoramaAtmosphere();
          const ctx = panoFxCanvas.getContext("2d");
          if (ctx && panoState) stepAndDrawSeason(ctx, panoState, ts, panoPointer);
          // Float a gentle golden musical note above the perched chick when BGM is playing!
          if (heroChickFx && isMusicPlaying() && ts - lastHeroNoteAt > 1850) {
            lastHeroNoteAt = ts;
            const note = document.createElement("span");
            note.className = "chick-note";
            note.textContent = Math.random() > 0.45 ? "♪" : "♫";
            heroChickFx.appendChild(note);
            window.setTimeout(() => note.remove(), 2150);
          }
        }
        panoRaf = window.requestAnimationFrame(tickPanoramaFx);
      }

      function ensurePanoramaLoop() {
        if (!panoRaf && panoFxCanvas && panoVisible && !document.hidden && isMotionActive()) {
          panoRaf = window.requestAnimationFrame(tickPanoramaFx);
        } else if (panoFxCanvas && !isMotionActive()) {
          const c = panoFxCanvas.getContext("2d");
          if (c) c.clearRect(0, 0, panoFxCanvas.width, panoFxCanvas.height);
        }
      }

      if (panoFxCanvas && canvasEl) {
        syncPanoramaAtmosphere();
        ensurePanoramaLoop();
        if (typeof IntersectionObserver !== "undefined") {
          new IntersectionObserver((entries) => {
            panoVisible = !!(entries[0] && entries[0].isIntersecting);
            ensurePanoramaLoop();
          }, { threshold: 0.05 }).observe(canvasEl);
        }
        window.addEventListener("resize", () => { syncPanoramaAtmosphere(); ensurePanoramaLoop(); }, { passive: true });
        document.addEventListener("visibilitychange", ensurePanoramaLoop);
        document.documentElement.addEventListener("homepage:motionchange", ensurePanoramaLoop);
      }

      function showMilestone(idx, animate, syncPulse) {
        const total = milestones.length;
        const nextIdx = ((idx % total) + total) % total;
        const wrapForward = activeMs === total - 1 && nextIdx === 0;
        const wrapBack = activeMs === 0 && nextIdx === total - 1;
        const goingBack = wrapBack || (!wrapForward && nextIdx < activeMs);
        const changed = nextIdx !== activeMs;
        activeMs = nextIdx;
        autoElapsed = 0;
        if (autoFill) autoFill.style.setProperty("--auto-pct", "0");
        const ms = milestones[activeMs];
        heroQuoteIdx = 0;
        if (heroChickSprite && ms.chick_sprite) {
          heroChickSprite.style.backgroundImage = `url('${ms.chick_sprite}')`;
        }
        if (heroChickTip) {
          heroChickTip.textContent = ms.chick_name || (isEn ? ms.chick_name_en : ms.chick_name_zh);
        }

        stampTabs.forEach((btn) => {
          const act = parseInt(btn.dataset.msIdx, 10) === activeMs;
          btn.classList.toggle("is-active", act);
          btn.setAttribute("aria-selected", String(act));
        });

        const chapterHref = (isEn ? "/en/journey/#chapter-" : "/journey/#chapter-") + ms.year;
        const msTitle = ms.title || (isEn ? ms.title_en : ms.title_zh);
        const msPlace = ms.place || (isEn ? ms.place_en : ms.place_zh);
        if (yearEl) {
          yearEl.textContent = ms.year;
          if (yearEl.tagName === "A") yearEl.setAttribute("href", chapterHref);
        }
        if (journeyLinkEl) journeyLinkEl.setAttribute("href", chapterHref);
        if (titleEl) titleEl.textContent = msTitle;
        if (placeEl) placeEl.textContent = msPlace;

        if (plateName && animate && changed) {
          plateName.classList.remove("is-entering");
          void plateName.offsetWidth;
          plateName.classList.add("is-entering");
        }

        const isNight = document.documentElement.dataset.theme === "night";
        const displayImg = resolveMsImg(ms, isNight);

        if (imgA && imgB && layers) {
          if (unfoldTimer) {
            window.clearTimeout(unfoldTimer);
            unfoldTimer = 0;
          }
          if (!animate || !changed) {
            const cur = frontSlot === "a" ? imgA : imgB;
            const other = frontSlot === "a" ? imgB : imgA;
            cur.src = displayImg;
            cur.alt = ms.year + " " + msTitle;
            cur.className = "yearbook__img is-current";
            other.className = "yearbook__img is-standby";
          } else {
            layers.dataset.back = String(goingBack);
            const incoming = frontSlot === "a" ? imgB : imgA;
            const outgoing = frontSlot === "a" ? imgA : imgB;
            incoming.src = displayImg;
            incoming.alt = ms.year + " " + msTitle;

            incoming.className = "yearbook__img is-standby";
            void incoming.offsetWidth;
            incoming.className = "yearbook__img is-incoming";
            outgoing.className = "yearbook__img is-outgoing";
            frontSlot = frontSlot === "a" ? "b" : "a";

            unfoldTimer = window.setTimeout(() => {
              incoming.className = "yearbook__img is-current";
              outgoing.className = "yearbook__img is-standby";
              unfoldTimer = 0;
            }, 630);
          }
        }
        // Softly prefetch only the single upcoming slide in background
        window.setTimeout(() => prefetchSlide(activeMs + 1), 900);

        if (typeof syncPanoramaAtmosphere === "function") {
          syncPanoramaAtmosphere();
          ensurePanoramaLoop();
        }
        if (syncPulse !== false && typeof syncPulseToYear === "function") {
          syncPulseToYear(ms.year);
        }
      }

      // Sync night-mode artwork & seasonal atmosphere when theme toggles
      new MutationObserver(() => {
        const ms = milestones[activeMs];
        if (ms && ms.image_night) {
          const isNight = document.documentElement.dataset.theme === "night";
          const cur = frontSlot === "a" ? imgA : imgB;
          if (cur) cur.src = isNight ? ms.image_night : ms.image;
        }
        syncPanoramaAtmosphere();
        ensurePanoramaLoop();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      if (prevBtn) prevBtn.addEventListener("click", () => showMilestone(activeMs - 1, true, true));
      if (nextBtn) nextBtn.addEventListener("click", () => showMilestone(activeMs + 1, true, true));

      stampTabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          showMilestone(parseInt(btn.dataset.msIdx, 10), true, true);
        });
        btn.addEventListener("keydown", (ev) => {
          if (ev.key === "ArrowLeft") {
            ev.preventDefault();
            showMilestone(activeMs - 1, true, true);
            stampTabs[activeMs] && stampTabs[activeMs].focus();
          } else if (ev.key === "ArrowRight") {
            ev.preventDefault();
            showMilestone(activeMs + 1, true, true);
            stampTabs[activeMs] && stampTabs[activeMs].focus();
          }
        });
      });

      // Pointer hover soft-light tracking + gentle breeze swirl + whisper-subtle parallax + auto-play hover pause
      if (canvasEl) {
        canvasEl.addEventListener("pointerenter", () => { autoHoverPaused = true; });
        canvasEl.addEventListener("pointermove", (ev) => {
          autoHoverPaused = true;
          const rect = canvasEl.getBoundingClientRect();
          const relX = ev.clientX - rect.left;
          const relY = ev.clientY - rect.top;
          const nx = relX / Math.max(1, rect.width);
          const ny = relY / Math.max(1, rect.height);
          canvasEl.style.setProperty("--mx", (nx * 100).toFixed(1) + "%");
          canvasEl.style.setProperty("--my", (ny * 100).toFixed(1) + "%");
          panoPointer.vx = panoPointer.active ? (relX - panoPointer.x) : 0;
          panoPointer.x = relX;
          panoPointer.y = relY;
          panoPointer.active = true;
          if (layers && isMotionActive() && window.innerWidth > 860) {
            layers.style.setProperty("--px", ((0.5 - nx) * 10).toFixed(1) + "px");
            layers.style.setProperty("--py", ((0.5 - ny) * 6).toFixed(1) + "px");
          }
        });
        canvasEl.addEventListener("pointerleave", () => {
          autoHoverPaused = false;
          panoPointer.active = false;
          panoPointer.vx = 0;
          if (layers) {
            layers.style.setProperty("--px", "0px");
            layers.style.setProperty("--py", "0px");
          }
        });
      }

      // ---------------------------------------------------------------------
      // Lab-Notebook Output Pulse Chart
      // ---------------------------------------------------------------------
      const pulseData = hub.pulse || [];
      const curvesGroup = document.getElementById("pulse-curves");
      const axesWrap = document.getElementById("pulse-axes");
      const cursorLine = document.getElementById("pulse-cursor-line");
      const dotPine = document.getElementById("pulse-dot-pine");
      const dotGold = document.getElementById("pulse-dot-gold");
      const tooltipEl = document.getElementById("pulse-tooltip");
      const readoutEl = document.getElementById("pulse-readout");
      const pulseRange = document.getElementById("pulse-range");
      const modeBtns = Array.from(document.querySelectorAll("[data-pulse-mode]"));

      let pulseMode = "cum";
      let pulseIdx = Math.max(0, pulseData.length - 1);

      const xStart = 78;
      const xEnd = 942;
      const yTop = 46;
      const yBot = 196;

      function catmullPath(pts) {
        if (!pts.length) return "";
        if (pts.length === 1) return `M${pts[0][0]},${pts[0][1]}`;
        let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[Math.max(0, i - 1)];
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const p3 = pts[Math.min(pts.length - 1, i + 2)];
          const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
          const cp1y = Math.min(yBot, Math.max(18, p1[1] + (p2[1] - p0[1]) / 6));
          const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
          const cp2y = Math.min(yBot, Math.max(18, p2[1] - (p3[1] - p1[1]) / 6));
          d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
        }
        return d;
      }

      function computePoints() {
        const n = pulseData.length;
        const maxVal = pulseMode === "cum" ? 36 : 15;
        const pinePts = [];
        const goldPts = [];
        for (let i = 0; i < n; i++) {
          const x = xStart + (n > 1 ? (i / (n - 1)) * (xEnd - xStart) : 0);
          const vPine = pulseMode === "cum" ? pulseData[i].research_cum : pulseData[i].research_add;
          const vGold = pulseMode === "cum" ? pulseData[i].works_cum : pulseData[i].works_add;
          const yPine = yBot - (vPine / maxVal) * (yBot - yTop);
          const yGold = yBot - (vGold / maxVal) * (yBot - yTop);
          pinePts.push([x, yPine]);
          goldPts.push([x, yGold]);
        }
        return { pinePts, goldPts };
      }

      function updatePulseCursor(idx) {
        if (!pulseData.length) return;
        pulseIdx = Math.max(0, Math.min(pulseData.length - 1, idx));
        const { pinePts, goldPts } = computePoints();
        const ptP = pinePts[pulseIdx];
        const ptG = goldPts[pulseIdx];
        const row = pulseData[pulseIdx];

        if (cursorLine) {
          cursorLine.setAttribute("x1", ptP[0].toFixed(1));
          cursorLine.setAttribute("x2", ptP[0].toFixed(1));
        }
        if (dotPine) {
          dotPine.setAttribute("cx", ptP[0].toFixed(1));
          dotPine.setAttribute("cy", ptP[1].toFixed(1));
        }
        if (dotGold) {
          dotGold.setAttribute("cx", ptG[0].toFixed(1));
          dotGold.setAttribute("cy", ptG[1].toFixed(1));
        }
        if (tooltipEl) {
          const vPine = pulseMode === "cum" ? row.research_cum : row.research_add;
          const vGold = pulseMode === "cum" ? row.works_cum : row.works_add;
          const pref = pulseMode === "cum" ? "" : "+";
          const lblPine = isEn ? "Research" : "科研";
          const lblGold = isEn ? "Works" : "作品";
          tooltipEl.innerHTML =
            `<strong>${row.year}</strong>` +
            `<span class="pt-sep">·</span>` +
            `<span class="pt-pine">${lblPine} ${pref}${vPine}</span>` +
            `<span class="pt-sep">·</span>` +
            `<span class="pt-gold">${lblGold} ${pref}${vGold}</span>`;
          const xPct = Math.max(20, Math.min(80, (ptP[0] / 1000) * 100));
          const highY = Math.min(ptP[1], ptG[1]);
          const yPct = Math.max(3, Math.min(54, (highY / 260) * 100 - 17));
          tooltipEl.style.left = xPct.toFixed(1) + "%";
          tooltipEl.style.top = yPct.toFixed(1) + "%";
        }
        if (readoutEl) {
          readoutEl.textContent = row.summary || (isEn ? row.summary_en : row.summary_zh);
        }
        if (pulseRange) pulseRange.value = String(pulseIdx);
      }

      function syncPulseToYear(yearStr) {
        if (!pulseData.length) return;
        const found = pulseData.findIndex((d) => d.year === yearStr);
        updatePulseCursor(found !== -1 ? found : 0);
      }

      function renderPulseChart(trace) {
        if (!curvesGroup || !pulseData.length) return;
        const { pinePts, goldPts } = computePoints();
        const pineLine = catmullPath(pinePts);
        const pineArea = `${pineLine} L${xEnd},${yBot} L${xStart},${yBot} Z`;
        const goldLine = catmullPath(goldPts);
        const goldArea = `${goldLine} L${xEnd},${yBot} L${xStart},${yBot} Z`;

        curvesGroup.innerHTML =
          `<path d="${pineArea}" fill="url(#pineWash)"/>` +
          `<path d="${goldArea}" fill="url(#goldWash)"/>` +
          `<path d="${pineLine}" fill="none" stroke="var(--color-accent)" stroke-width="2.6" stroke-linecap="round"/>` +
          `<path d="${goldLine}" fill="none" stroke="var(--color-gold-bright)" stroke-width="2.2" stroke-linecap="round"/>`;

        if (trace) {
          curvesGroup.classList.remove("is-tracing");
          void curvesGroup.offsetWidth;
          curvesGroup.classList.add("is-tracing");
        }

        if (axesWrap) {
          const yLabels = pulseMode === "cum" ? [36, 24, 12, 0] : [15, 10, 5, 0];
          const yPcts = [17.7, 36.9, 56.2, 75.4];
          let html = "";
          yLabels.forEach((lbl, i) => {
            html += `<span class="pulse-axis-y" style="top:${yPcts[i]}%">${lbl}</span>`;
          });
          pulseData.forEach((d, i) => {
            const xPct = ((xStart + (i / (pulseData.length - 1)) * (xEnd - xStart)) / 1000) * 100;
            html += `<span class="pulse-axis-x" style="left:${xPct.toFixed(1)}%">${d.year}</span>`;
          });
          axesWrap.innerHTML = html;
        }
        updatePulseCursor(pulseIdx);
      }

      modeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextMode = btn.dataset.pulseMode || "cum";
          if (nextMode === pulseMode) return;
          pulseMode = nextMode;
          modeBtns.forEach((b) => {
            const act = b === btn;
            b.classList.toggle("is-active", act);
            b.setAttribute("aria-pressed", String(act));
          });
          renderPulseChart(true);
        });
      });

      if (pulseRange) {
        pulseRange.addEventListener("input", () => {
          const idx = parseInt(pulseRange.value, 10);
          updatePulseCursor(idx);
          const yr = pulseData[idx] && pulseData[idx].year;
          const matchMs = milestones.findIndex((m) => m.year === yr);
          if (matchMs !== -1 && matchMs !== activeMs) {
            showMilestone(matchMs, true, false);
          }
        });
      }

      renderPulseChart(false);

      // Auto-trace output pulse curves smoothly the first time Section 03 enters the viewport
      const pulseEl = document.getElementById("studio-pulse");
      if (pulseEl && typeof IntersectionObserver !== "undefined" && isMotionActive()) {
        let pulseTraced = false;
        const pObs = new IntersectionObserver((entries) => {
          if (!pulseTraced && entries[0] && entries[0].isIntersecting) {
            pulseTraced = true;
            renderPulseChart(true);
            pObs.disconnect();
          }
        }, { threshold: 0.25 });
        pObs.observe(pulseEl);
      }

      // Crisp 600ms cubic-out count-up on the 4-column hero academic ledger (13 / 18 / 15 / 31)
      if (isMotionActive()) {
        const statNums = Array.from(document.querySelectorAll(".ledger-stat strong"));
        const targets = statNums.map((el) => parseInt(el.textContent, 10) || 0);
        if (statNums.length && targets.some((n) => n > 0)) {
          const startTs = performance.now();
          const dur = 640;
          function stepCount(now) {
            const t = Math.min(1, (now - startTs) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            statNums.forEach((el, i) => {
              el.textContent = String(t >= 1 ? targets[i] : Math.max(1, Math.round(targets[i] * eased)));
            });
            if (t < 1 && isMotionActive()) window.requestAnimationFrame(stepCount);
            else statNums.forEach((el, i) => { el.textContent = String(targets[i]); });
          }
          window.requestAnimationFrame(stepCount);
        }
      }

      // ---------------------------------------------------------------------
      // Native Paper Modals (Products, Honors, About, Share)
      // ---------------------------------------------------------------------
      const detailModal = document.getElementById("studio-detail-modal");
      const detailContent = document.getElementById("detail-modal-content");
      const prodMap = new Map((hub.products || []).map((p) => [p.id, p]));
      const honorMap = new Map((hub.honors || []).map((h) => [h.id, h]));

      function escHtml(s) {
        return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
      }

      function safeRichHtml(s) {
        return escHtml(s)
          .replace(/&lt;(\/?)(em|strong)&gt;/gi, "<$1$2>");
      }

      function openDialog(dlg) {
        if (!dlg) return;
        if (typeof dlg.showModal === "function") dlg.showModal();
        else dlg.setAttribute("open", "");
      }

      document.querySelectorAll("[data-open-dialog]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openDialog(document.getElementById(btn.getAttribute("data-open-dialog")));
        });
      });

      document.querySelectorAll("[data-product-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = prodMap.get(btn.dataset.productId);
          if (!p || !detailModal || !detailContent) return;
          const name = p.name || (isEn ? p.name_en : p.name_zh);
          const cat = p.cat || (isEn ? (p.cat_en || p.tier_en) : (p.cat_zh || p.tier_zh));
          const status = p.status || (isEn ? (p.status_en || p.tier_en) : (p.status_zh || p.tier_zh));
          const desc = p.desc || (isEn ? (p.full_desc_en || p.desc_en) : (p.full_desc_zh || p.desc_zh));
          const imgSrc = p.image || p.thumb;
          let pUrl = p.url || ((isEn && (p.primary_url_en || p.url_en)) ? (p.primary_url_en || p.url_en) : (p.primary_url || p.url));
          if (isEn && pUrl && pUrl.startsWith("/cv/")) pUrl = pUrl.replace("/cv/", "/en/cv/");
          const pLbl = p.primary_label || (isEn ? (p.primary_label_en || "Open") : (p.primary_label_zh || "前往查看"));
          const sUrl = p.secondary_url || (isEn ? p.secondary_url_en : p.secondary_url_zh);
          const sLbl = p.secondary_label || (isEn ? p.secondary_label_en : p.secondary_label_zh);
          const isExtP = pUrl && pUrl.startsWith("http");
          const isExtS = sUrl && sUrl.startsWith("http");
          const allUrl = isEn ? "/en/works/?tab=projects" : "/works/?tab=projects";
          const allLbl = isEn ? "Browse all 21 projects →" : "查看全部 21 项作品 →";

          detailContent.innerHTML =
            `<p class="paper-modal__kicker">${escHtml(p.date || p.year)} / ${escHtml(cat)}</p>` +
            `<h2 id="detail-modal-title">${safeRichHtml(name)}</h2>` +
            `<span class="paper-modal__status${p.status_kind === "soon" || p.status_kind === "wip" ? " paper-modal__status--soon" : ""}">${escHtml(status)}</span>` +
            `<div class="paper-modal__media"><img src="${escHtml(imgSrc)}" alt="${escHtml(name)}" width="1440" height="810"></div>` +
            `<p class="paper-modal__text">${safeRichHtml(desc)}</p>` +
            `<div class="paper-modal__actions">` +
              `<a class="paper-btn paper-btn--primary" href="${escHtml(pUrl)}"${isExtP ? ' target="_blank" rel="noopener"' : ""}>${escHtml(pLbl)}${isExtP ? " ↗" : " →"}</a>` +
              (sUrl ? `<a class="paper-btn paper-btn--soft" href="${escHtml(sUrl)}"${isExtS ? ' target="_blank" rel="noopener"' : ""}>${escHtml(sLbl)}</a>` : "") +
            `</div>` +
            `<div class="paper-modal__links"><a href="${allUrl}">${allLbl}</a></div>`;
          openDialog(detailModal);
        });
      });

      document.querySelectorAll("[data-honor-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const h = honorMap.get(btn.dataset.honorId);
          if (!h || !detailModal || !detailContent) return;
          const title = h.title || (isEn ? h.title_en : h.title_zh);
          const meta = h.meta || (isEn ? h.meta_en : h.meta_zh);
          const desc = h.desc || (isEn ? h.desc_en : h.desc_zh);
          const lUrl = h.link_url || (isEn ? h.link_url_en : h.link_url_zh);
          const lLbl = h.link_label || (isEn ? h.link_label_en : h.link_label_zh);
          detailContent.innerHTML =
            `<p class="paper-modal__kicker">${escHtml(meta)}</p>` +
            `<h2 id="detail-modal-title">${safeRichHtml(title)}</h2>` +
            `<p class="paper-modal__text">${safeRichHtml(desc)}</p>` +
            `<div class="paper-modal__links"><a href="${escHtml(lUrl)}">${escHtml(lLbl)} ↗</a></div>`;
          openDialog(detailModal);
        });
      });

      document.querySelectorAll("dialog.paper-modal").forEach((dlg) => {
        dlg.addEventListener("click", (ev) => {
          if (ev.target === dlg) dlg.close();
        });
        dlg.querySelectorAll("[data-close-dialog]").forEach((btn) => {
          btn.addEventListener("click", () => dlg.close());
        });
      });
    }
  }

  // Clipboard copy buttons inside modals & collaborate chips
  document.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy-text");
      const copied = btn.getAttribute("data-copied-label") || "Copied ✓";
      if (!val) return;
      const orig = btn.innerHTML;
      const flash = () => {
        btn.textContent = copied;
        btn.classList.add("is-copied");
        window.setTimeout(() => {
          btn.innerHTML = orig;
          btn.classList.remove("is-copied");
        }, 1700);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(flash).catch(flash);
      } else {
        flash();
      }
    });
  });

  // =========================================================================
  // 1D. /collaborate/ Interactive Editorial Capability & Scope Word Cloud
  // =========================================================================
  const collabCloud = document.getElementById("collab-cloud");
  if (collabCloud) {
    const field = document.getElementById("collab-cloud-field");
    const tags = Array.from(collabCloud.querySelectorAll(".collab-cloud__tag"));
    const filterBtns = Array.from(collabCloud.querySelectorAll("[data-cloud-filter]"));
    const scopeEl = document.getElementById("collab-cloud-scope");
    const proofEl = document.getElementById("collab-cloud-proof");
    const mailEl = document.getElementById("collab-cloud-mail");
    const mailTextEl = document.getElementById("collab-cloud-mail-text");

    const defaultState = {
      cat: "research",
      scope: scopeEl ? scopeEl.textContent.trim() : "",
      proof: proofEl ? proofEl.textContent.trim() : "",
      kw: ""
    };
    const catDefaults = isEn ? {
      all: defaultState,
      indie: {
        cat: "indie",
        scope: "Indie Products (Solo)",
        proof: "Buy-to-play & free indie titles maintained independently: Waiting for an Egg (Steam), Word Egg (Demo ready), and Three Kingdoms Sandtable.",
        kw: "Indie Products"
      },
      research: {
        cat: "research",
        scope: "Research & Workshops",
        proof: "Co-designing serious games & LLM adaptive learning prototypes, AI literacy workshops, PBL courses, and invited academic talks.",
        kw: "Research & Workshops"
      },
      team: {
        cat: "team",
        scope: "Team & Lab Joint Liaison",
        proof: "Esports education assessment and FutureEd platforms are conducted jointly through affiliated ZJU labs & centers—never solo freelance.",
        kw: "Team & Lab Partnership"
      }
    } : {
      all: defaultState,
      indie: {
        cat: "indie",
        scope: "独立作品（个人维护）",
        proof: "本人独立开发与维护的数字作品：《等一个蛋》（Steam ¥18 买断）、《词蛋工坊》（Demo 就绪）及《三国推演志》（免费网页直玩）。",
        kw: "独立数字作品"
      },
      research: {
        cat: "research",
        scope: "科研原型与课程分享",
        proof: "面向高校课题组、中小学与学术社群，提供严肃游戏与 AI 互动原型协作、AI 素养工作坊、PBL 课程支持与学术写作分享。",
        kw: "科研与课程协作"
      },
      team: {
        cat: "team",
        scope: "依托团队联合对接",
        proof: "电竞教育测评系统与未来教育枢纽/棱镜均依托所属实验室及课题组团队联合开展，不以个人名义单独承接，欢迎来信协助对接。",
        kw: "团队与平台联合对接"
      }
    };

    let activeCat = "all";
    let selectedTag = null;

    function buildMailto(kw) {
      if (!kw) {
        return isEn
          ? "mailto:wmkhappy7@gmail.com?subject=%5BCollaboration%20Inquiry%5D"
          : "mailto:wmkhappy7@gmail.com?subject=%E3%80%90%E5%90%88%E4%BD%9C%E5%92%A8%E8%AF%A2%E3%80%91";
      }
      const subj = isEn ? `[Collaboration · ${kw}]` : `【合作咨询 · ${kw}】`;
      const body = isEn
        ? `Hi Minkai,\n1. Name & Affiliation:\n2. Interest (${kw}):\n3. Brief Details & Timeline:`
        : `您好王老师：\n1. 称呼与所在单位：\n2. 意向主题（${kw}）：\n3. 简要需求与预期时间：`;
      return `mailto:wmkhappy7@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    }

    function renderDock(info) {
      if (scopeEl) {
        scopeEl.textContent = info.scope || defaultState.scope;
        scopeEl.className = "collab-cloud__scope is-tone-" + (info.cat || "research");
      }
      if (proofEl) proofEl.textContent = info.proof || defaultState.proof;
      if (mailEl) mailEl.setAttribute("href", buildMailto(info.kw));
      if (mailTextEl) {
        if (!info.kw) {
          mailTextEl.textContent = isEn ? "Inquire via Email →" : "发邮件咨询 →";
        } else {
          const maxLen = isEn ? 22 : 12;
          const shortKw = info.kw.length > maxLen ? info.kw.slice(0, maxLen - 1) + "…" : info.kw;
          mailTextEl.textContent = isEn ? `Email about "${shortKw}" →` : `就「${shortKw}」发邮件 →`;
        }
      }
    }

    function tagInfo(btn) {
      return {
        cat: btn.dataset.cat || "research",
        scope: btn.dataset.scope || "",
        proof: btn.dataset.proof || "",
        kw: btn.dataset.kw || btn.textContent.trim()
      };
    }

    function applyCloudCategory(cat) {
      activeCat = cat;
      filterBtns.forEach((b) => {
        const act = b.dataset.cloudFilter === cat;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      tags.forEach((t) => {
        const match = cat === "all" || t.dataset.cat === cat;
        t.classList.toggle("is-dimmed", !match);
        if (!match && t === selectedTag) {
          t.classList.remove("is-selected");
          selectedTag = null;
        }
      });
      if (!selectedTag) renderDock(catDefaults[cat] || defaultState);
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyCloudCategory(btn.dataset.cloudFilter || "all"));
    });

    tags.forEach((tag) => {
      const preview = () => {
        if (field) field.classList.add("is-spotlighting");
        renderDock(tagInfo(tag));
      };
      const restore = () => {
        if (field) field.classList.remove("is-spotlighting");
        if (selectedTag) renderDock(tagInfo(selectedTag));
        else renderDock(catDefaults[activeCat] || defaultState);
      };
      tag.addEventListener("mouseenter", preview);
      tag.addEventListener("focus", preview);
      tag.addEventListener("mouseleave", restore);
      tag.addEventListener("blur", restore);

      tag.addEventListener("click", () => {
        if (activeCat !== "all" && tag.dataset.cat !== activeCat) {
          applyCloudCategory("all");
        }
        tags.forEach((t) => t.classList.toggle("is-selected", t === tag));
        selectedTag = tag;
        renderDock(tagInfo(tag));

        const targetSel = tag.dataset.target;
        const targetEl = targetSel ? document.querySelector(targetSel) : null;
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: isMotionActive() ? "smooth" : "auto", block: "center" });
          targetEl.classList.remove("is-cloud-flash");
          void targetEl.offsetWidth;
          targetEl.classList.add("is-cloud-flash");
          window.setTimeout(() => targetEl.classList.remove("is-cloud-flash"), 1250);
        }
      });
    });
  }

  // =========================================================================
  // 2. /journey/ Living 16-bit Pixel Storybook Trail + Animated Chick Canvas
  // =========================================================================
  const chapterList = document.getElementById("journey-chapters");
  if (chapterList) {
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dualImgs = Array.from(chapterList.querySelectorAll("img[data-night-src]"));
    if (dualImgs.length) {
      const syncJourneyThemeImgs = () => {
        const isNight = document.documentElement.dataset.theme === "night";
        dualImgs.forEach((img) => {
          const target = isNight ? img.dataset.nightSrc : img.dataset.daySrc;
          if (target && !img.src.endsWith(target)) img.src = target;
        });
      };
      syncJourneyThemeImgs();
      new MutationObserver(syncJourneyThemeImgs).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    const cards = Array.from(chapterList.querySelectorAll(".story-row"));
    const tabs = Array.from(document.querySelectorAll("[data-chapter-target]"));
    const stage = document.getElementById("journey-stage");
    const trailCanvas = document.getElementById("journey-trail-canvas");
    const chickOverlay = document.getElementById("chick-overlay");
    const chickActor = document.getElementById("chick-actor");
    const chickSprite = document.getElementById("chick-sprite");
    const chickTag = document.getElementById("chick-tag");
    const chickBubble = document.getElementById("chick-bubble");
    const chickSparkles = document.getElementById("chick-sparkles");
    const autoWalkBtn = document.getElementById("chick-autowalk-btn");

    let chaptersData = [];
    const jDataEl = document.getElementById("journey-chick-data");
    if (jDataEl) {
      try { chaptersData = JSON.parse(jDataEl.textContent) || []; } catch (e) { chaptersData = []; }
    }

    // Load authentic Waiting for an Egg pixel chick sheets & world props
    function loadImg(src) {
      const im = new Image();
      im.src = src;
      return im;
    }
    const chickImgs = chaptersData.map((ch) => loadImg(ch.chick_sprite || "/images/sprites/chick-2026-springer.png"));
    const eggImg = loadImg("/images/sprites/egg-top.png");
    const props = {
      wisdomTree: loadImg("/images/sprites/world/wisdom_tree.png"),
      autumnTree: loadImg("/images/sprites/world/autumn_tree.png"),
      sakuraTree: loadImg("/images/sprites/world/sakura_tree.png"),
      pineTree: loadImg("/images/sprites/world/pine_tree.png"),
      cozyCottage: loadImg("/images/sprites/world/cozy_cottage.png"),
      nightCottage: loadImg("/images/sprites/world/night_cottage.png"),
      springCottage: loadImg("/images/sprites/world/spring_cottage.png"),
      coop: loadImg("/images/sprites/world/coop_shelter.png"),
      stone: loadImg("/images/sprites/world/curious_stone.png"),
      bush: loadImg("/images/sprites/world/bush_round.png"),
      blueberry: loadImg("/images/sprites/world/blueberry_bush.png"),
      grass: loadImg("/images/sprites/world/grass_tuft.png"),
      woodenFish: loadImg("/images/sprites/world/wooden_fish.png")
    };

    let currentChapterIdx = 0;
    let quoteIdx = 0;
    let mobileBubbleTimer = 0;
    let autoWalkRaf = 0;
    let isAutoWalking = false;
    let hasClickedChick = false;

    // Trail & live chick physics state (Wide 360px sweeping S-curve storybook trail!)
    const TRAIL_W = 360;
    let trailH = 2200;
    let chapterYs = [];
    let targetChickY = 200;
    let chickY = 200;
    let chickFacing = 1;
    let hopY = 0;
    let hopVel = 0;
    let animClock = 0;
    let isScrollingNow = false;
    let scrollCalmTimer = 0;
    let bubbleRevealTimer = 0;
    const pawprints = [];
    const bursts = [];
    let lastPawY = -999;

    // Interactive Clickable Signposts + Idle Curious Chick Peek State
    const chapterPrimaryLinks = cards.map((card) => {
      const a = card.querySelector(".story-links a");
      if (!a) return null;
      return {
        href: a.getAttribute("href") || "",
        external: a.getAttribute("target") === "_blank",
        label: a.textContent.replace(/[↗→]/g, "").trim()
      };
    });
    let signpostBoxes = [];
    let hoveredSignpostIdx = -1;
    let lastUserActiveAt = performance.now();
    let lastIdlePeekAt = performance.now();

    function pathX(y) {
      return TRAIL_W * 0.5 + Math.sin(y * 0.0066 + 0.55) * 44 + Math.cos(y * 0.0028) * 14;
    }

    function measureStage() {
      if (!stage) return;
      const sr = stage.getBoundingClientRect();
      trailH = Math.max(600, Math.round(stage.offsetHeight));
      chapterYs = cards.map((c) => {
        const cr = c.getBoundingClientRect();
        return Math.round(cr.top - sr.top + cr.height * 0.5);
      });
      if (trailCanvas) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        trailCanvas.width = Math.round(TRAIL_W * dpr);
        trailCanvas.height = Math.round(trailH * dpr);
        trailCanvas.style.width = TRAIL_W + "px";
        trailCanvas.style.height = trailH + "px";
      }
      if (chapterYs.length && chickY === 230 && targetChickY === 230) {
        chickY = chapterYs[0];
        targetChickY = chapterYs[0];
      }
    }

    function spawnCanvasBurst(x, y, withEgg) {
      if (reduceMotion) return;
      const count = withEgg ? 9 : 6;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() * 0.45 - 0.22);
        const spd = withEgg && i === 0 ? 2.6 : 1.5 + Math.random() * 2.1;
        bursts.push({
          x,
          y: y - 16,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (withEgg && i === 0 ? 3.8 : 2.1),
          life: 1,
          egg: withEgg && i === 0,
          size: 4 + (i % 3)
        });
      }
    }

    function flashMobileBubble() {
      if (!chickOverlay) return;
      chickOverlay.classList.add("is-mobile-speaking");
      if (mobileBubbleTimer) window.clearTimeout(mobileBubbleTimer);
      mobileBubbleTimer = window.setTimeout(() => {
        chickOverlay.classList.remove("is-mobile-speaking");
      }, 3600);
    }

    function spawnDomSparkles(withEgg) {
      if (!chickSparkles || reduceMotion || window.innerWidth > 860) return;
      const count = withEgg ? 6 : 4;
      for (let i = 0; i < count; i++) {
        const sp = document.createElement("span");
        const isEgg = withEgg && i === 0;
        sp.className = isEgg ? "chick-spark chick-spark--egg" : "chick-spark";
        const angle = (Math.PI * 2 * i) / count;
        const dist = isEgg ? 38 : 24 + Math.random() * 16;
        sp.style.setProperty("--dx", (Math.cos(angle) * dist).toFixed(1) + "px");
        sp.style.setProperty("--dy", (Math.sin(angle) * dist - 12).toFixed(1) + "px");
        chickSparkles.appendChild(sp);
        window.setTimeout(() => sp.remove(), 660);
      }
    }

    function setBubbleText(txt, revealNow) {
      if (!chickBubble || !txt) return;
      chickBubble.textContent = txt;
      chickBubble.classList.remove("is-popping");
      void chickBubble.offsetWidth;
      chickBubble.classList.add("is-popping");
      if (revealNow && chickOverlay) {
        chickOverlay.classList.add("is-speaking", "is-mobile-speaking");
        if (bubbleRevealTimer) window.clearTimeout(bubbleRevealTimer);
        bubbleRevealTimer = window.setTimeout(() => {
          chickOverlay.classList.remove("is-speaking", "is-mobile-speaking");
        }, 2800);
      }
      window.setTimeout(() => chickBubble.classList.remove("is-popping"), 260);
    }

    function activateChapter(idx, sparkle) {
      if (idx < 0 || idx >= cards.length) return;
      const changed = idx !== currentChapterIdx;
      currentChapterIdx = idx;
      const ch = chaptersData[idx];
      const targetId = cards[idx].dataset.chapter;

      cards.forEach((c, i) => c.classList.toggle("is-current-chapter", i === idx));
      tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.chapterTarget === targetId));

      if (ch && changed) {
        quoteIdx = 0;
        if (chickSprite && ch.chick_sprite) {
          chickSprite.style.backgroundImage = `url('${ch.chick_sprite}')`;
        }
        if (chickTag) {
          chickTag.textContent = isEn ? ch.chick_name_en : ch.chick_name_zh;
        }
        const qs = isEn ? ch.quotes_en : ch.quotes_zh;
        if (qs && qs.length) setBubbleText(qs[0], sparkle);
        if (sparkle) {
          spawnCanvasBurst(pathX(chickY), chickY, false);
          spawnDomSparkles(false);
        }
      }
    }

    // Click / Tap Pixel Chick interaction: physics hop + golden egg burst + reveal speech whisper!
    if (chickActor) {
      chickActor.addEventListener("click", () => {
        hasClickedChick = true;
        lastUserActiveAt = performance.now();
        hopVel = -8.4;
        spawnCanvasBurst(pathX(chickY), chickY, true);
        spawnDomSparkles(true);
        chickActor.classList.remove("is-hopping");
        void chickActor.offsetWidth;
        chickActor.classList.add("is-hopping");
        window.setTimeout(() => chickActor.classList.remove("is-hopping"), 540);
        const ch = chaptersData[currentChapterIdx];
        if (ch) {
          const qs = isEn ? ch.quotes_en : ch.quotes_zh;
          if (qs && qs.length) {
            quoteIdx = (quoteIdx + 1) % qs.length;
            setBubbleText(qs[quoteIdx], true);
          }
        }
      });
    }

    // Clicking any year dot jumps straight to that chapter & morphs the pixel chick
    tabs.forEach((tab) => {
      tab.addEventListener("click", (ev) => {
        const targetId = tab.dataset.chapterTarget;
        const idx = cards.findIndex((c) => c.dataset.chapter === targetId);
        if (idx >= 0) {
          ev.preventDefault();
          activateChapter(idx, true);
          cards[idx].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        }
      });
    });

    function updateJourneyOnScroll(isScrollingEvent) {
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const scrollFrac = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const bottomBlend = Math.max(0, (scrollFrac - 0.78) / 0.22);
      const midY = vh * (0.42 + bottomBlend * 0.36);

      if (stage && chapterYs.length) {
        const sr = stage.getBoundingClientRect();
        const firstY = chapterYs[0];
        const lastY = chapterYs[chapterYs.length - 1];
        const viewAnchorInStage = (vh * (0.44 + bottomBlend * 0.24)) - sr.top;
        targetChickY = Math.max(firstY - 12, Math.min(lastY + 12, viewAnchorInStage));
      }

      let bestIdx = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const center = r.top + r.height * 0.45;
        const dist = Math.abs(center - midY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
        if (!reduceMotion) {
          const paint = Math.max(0.22, Math.min(1, (vh * 0.96 - r.top) / (vh * 0.52)));
          card.style.setProperty("--paint", paint.toFixed(3));
        } else {
          card.style.setProperty("--paint", "1");
        }
      });
      if (window.scrollY <= 36) {
        bestIdx = 0;
        if (chapterYs.length) targetChickY = chapterYs[0];
      } else if (scrollFrac >= 0.96) {
        bestIdx = cards.length - 1;
        if (chapterYs.length) targetChickY = chapterYs[chapterYs.length - 1];
      }
      activateChapter(bestIdx, isScrollingEvent);

      if (isScrollingEvent) {
        lastUserActiveAt = performance.now();
        isScrollingNow = true;
        if (chickSprite && !reduceMotion) chickSprite.dataset.state = "walk";
        if (scrollCalmTimer) window.clearTimeout(scrollCalmTimer);
        scrollCalmTimer = window.setTimeout(() => {
          isScrollingNow = false;
          if (!isAutoWalking && chickSprite) chickSprite.dataset.state = "idle";
        }, 260);
      }
    }

    // Crisp 16-bit Pixel Scenery Helpers for the Center Trail Canvas
    function drawSignpost(ctx, x, y, dir, isNight, hovered, tipLabel) {
      const rx = Math.round(x);
      const ry = Math.round(y);
      // Wood post shadow
      ctx.fillStyle = "rgba(42, 30, 14, 0.22)";
      ctx.fillRect(rx - 5, ry + 13, 12, 4);
      // Wooden post
      ctx.fillStyle = isNight ? "#5d432c" : "#785334";
      ctx.fillRect(rx - 2, ry - 10, 4, 24);
      ctx.fillStyle = isNight ? "#735438" : "#966a44";
      ctx.fillRect(rx - 2, ry - 10, 2, 24);
      // Terracotta arrow plaque pointing left (-1) or right (+1)
      const bw = 24;
      const bh = 11;
      const bx = dir < 0 ? rx - bw + 6 : rx - 6;
      const by = ry - 8;
      if (hovered) {
        ctx.fillStyle = isNight ? "rgba(245, 205, 115, 0.34)" : "rgba(217, 138, 31, 0.32)";
        ctx.fillRect(bx - (dir < 0 ? 7 : 3), by - 3, bw + 10, bh + 6);
      }
      ctx.fillStyle = hovered
        ? (isNight ? "#c8623d" : "#cf5534")
        : (isNight ? "#9d4630" : "#b84a31");
      ctx.fillRect(bx, by, bw, bh);
      // Arrowhead tip
      if (dir < 0) {
        ctx.fillRect(bx - 3, by + 2, 3, bh - 4);
        ctx.fillRect(bx - 5, by + 4, 2, bh - 8);
      } else {
        ctx.fillRect(bx + bw, by + 2, 3, bh - 4);
        ctx.fillRect(bx + bw + 3, by + 4, 2, bh - 8);
      }
      // Cream painted mini arrow icon inside plaque
      ctx.fillStyle = "#fff6e5";
      ctx.fillRect(bx + 6, by + 5, 11, 2);
      if (dir < 0) {
        ctx.fillRect(bx + 5, by + 4, 2, 4);
        ctx.fillRect(bx + 7, by + 3, 2, 6);
      } else {
        ctx.fillRect(bx + 16, by + 4, 2, 4);
        ctx.fillRect(bx + 14, by + 3, 2, 6);
      }
      if (hovered && tipLabel) {
        const text = (isEn ? "Open: " : "直达：") + (tipLabel.length > 14 ? tipLabel.slice(0, 13) + "…" : tipLabel);
        ctx.save();
        ctx.font = "600 11px 'HarmonyOS Sans SC', 'PingFang SC', sans-serif";
        const tw = Math.ceil(ctx.measureText(text).width);
        const pw = tw + 14;
        const ph = 20;
        const px = Math.max(8, Math.min(TRAIL_W - pw - 8, Math.round(rx - pw * 0.5)));
        const py = Math.round(by - ph - 7);
        ctx.fillStyle = isNight ? "rgba(24, 30, 41, 0.94)" : "rgba(255, 253, 246, 0.96)";
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = isNight ? "rgba(242, 190, 84, 0.65)" : "rgba(163, 84, 36, 0.48)";
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 0.5, py + 0.5, pw - 1, ph - 1);
        ctx.fillStyle = isNight ? "#f5cd73" : "#241c13";
        ctx.textBaseline = "middle";
        ctx.fillText(text, px + 7, py + ph * 0.5 + 0.5);
        ctx.restore();
      }
    }

    function drawPixelTree(ctx, x, y, style, sway, isNight) {
      const rx = Math.round(x);
      const ry = Math.round(y);
      const sw = Math.round(sway);
      ctx.fillStyle = "rgba(38, 28, 12, 0.16)";
      ctx.fillRect(rx - 14, ry + 2, 28, 6);

      if (style === "bamboo") {
        const stalks = [-8, 0, 7];
        stalks.forEach((ox, idx) => {
          const h = 42 + (idx % 2) * 12;
          ctx.fillStyle = isNight ? "#335e44" : "#4e8658";
          ctx.fillRect(rx + ox + Math.round(sw * 0.5), ry - h, 4, h + 2);
          ctx.fillStyle = isNight ? "#4f8a62" : "#78b47c";
          ctx.fillRect(rx + ox + Math.round(sw * 0.5), ry - h, 2, h);
          for (let seg = 10; seg < h; seg += 12) {
            ctx.fillStyle = isNight ? "#213f2d" : "#345e3d";
            ctx.fillRect(rx + ox - 1 + Math.round(sw * 0.5), ry - seg, 6, 2);
          }
          // Bamboo leaf clusters
          ctx.fillStyle = isNight ? "#5c9d70" : "#6ea96f";
          ctx.fillRect(rx + ox - 7 + sw, ry - h - 4, 10, 4);
          ctx.fillRect(rx + ox + 2 + sw, ry - h + 6, 10, 4);
        });
        return;
      }

      if (style === "pine") {
        ctx.fillStyle = "#5c4028";
        ctx.fillRect(rx - 3, ry - 10, 6, 14);
        const c1 = isNight ? "#24493b" : "#2f644d";
        const c2 = isNight ? "#356854" : "#448265";
        [[26, 12, 10], [20, 22, 10], [12, 32, 10], [6, 39, 7]].forEach(([w, dy, h]) => {
          ctx.fillStyle = c1;
          ctx.fillRect(rx - w / 2, ry - dy - h, w, h);
          ctx.fillStyle = c2;
          ctx.fillRect(rx - w / 2 + 2, ry - dy - h, Math.max(2, w * 0.45), h - 2);
        });
        return;
      }

      // Rounded storybook pixel tree (sakura / autumn / oak)
      ctx.fillStyle = "#704d30";
      ctx.fillRect(rx - 4, ry - 16, 8, 20);
      ctx.fillStyle = "#8c613e";
      ctx.fillRect(rx - 4, ry - 16, 3, 18);

      const pal = style === "sakura"
        ? (isNight ? ["#b9728a", "#d997ae", "#f5cad8"] : ["#df91aa", "#f3b5c9", "#fde0ea"])
        : style === "autumn"
          ? (isNight ? ["#9c5024", "#c5702c", "#e49d44"] : ["#c2642a", "#df8736", "#f2b858"])
          : (isNight ? ["#2e5942", "#43785a", "#609c76"] : ["#447b4e", "#639e62", "#88c27c"]);

      ctx.fillStyle = pal[0];
      ctx.fillRect(rx - 18 + sw, ry - 38, 36, 22);
      ctx.fillRect(rx - 14 + sw, ry - 44, 28, 30);
      ctx.fillStyle = pal[1];
      ctx.fillRect(rx - 15 + sw, ry - 42, 26, 20);
      ctx.fillStyle = pal[2];
      ctx.fillRect(rx - 11 + sw, ry - 41, 14, 10);
    }

    function drawSpriteProp(ctx, img, x, y, drawW, drawH) {
      if (!img || !img.complete || !img.naturalWidth) return;
      ctx.drawImage(img, Math.round(x - drawW * 0.5), Math.round(y - drawH), drawW, drawH);
    }

    function renderTrailCanvas(ts) {
      if (!trailCanvas || !stage) return;
      if (window.innerWidth <= 860) return;

      const ctx = trailCanvas.getContext("2d");
      if (!ctx) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const isNight = document.documentElement.dataset.theme === "night";

      // Ease chick vertically along the winding path
      const dy = targetChickY - chickY;
      if (Math.abs(dy) > 0.35) {
        chickY += dy * 0.14;
      } else {
        chickY = targetChickY;
      }

      // Chick hop gravity physics
      if (hopY < 0 || hopVel !== 0) {
        hopY += hopVel;
        hopVel += 0.58;
        if (hopY >= 0) {
          hopY = 0;
          hopVel = 0;
        }
      }

      const walking = Math.abs(dy) > 1.2 || isScrollingNow || isAutoWalking;
      const cx = pathX(chickY);
      const slopeDx = pathX(chickY + 12) - pathX(chickY - 12);
      if (walking && Math.abs(slopeDx) > 0.4) {
        chickFacing = slopeDx >= 0 ? 1 : -1;
      } else if (!walking && !reduceMotion && isMotionActive() && ts - lastUserActiveAt > 4200 && ts - lastIdlePeekAt > 3400) {
        // Gentle idle desktop-companion curious glance left/right
        chickFacing = -chickFacing;
        lastIdlePeekAt = ts;
      }

      // Drop subtle fading pawprints while walking
      if (walking && Math.abs(chickY - lastPawY) > 18) {
        lastPawY = chickY;
        pawprints.push({ x: cx + (pawprints.length % 2 === 0 ? -4 : 4), y: chickY + 2, alpha: 0.72 });
        if (pawprints.length > 26) pawprints.shift();
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, TRAIL_W, trailH);

      const topY = 0;
      const botY = trailH - 18;

      function traceRoad(yStart, yEnd) {
        ctx.beginPath();
        for (let y = yStart; y <= yEnd; y += 6) {
          const x = pathX(y);
          if (y === yStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }

      // 1. Soft sweeping olive-clover meadow shoulder (organic curved strokes, emerging right under navbar!)
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      traceRoad(topY, botY);
      ctx.strokeStyle = isNight ? "rgba(42, 68, 56, 0.50)" : "rgba(164, 188, 130, 0.36)";
      ctx.lineWidth = 54;
      ctx.stroke();

      // 2. Warm earthy road verge outline
      traceRoad(topY, botY);
      ctx.strokeStyle = isNight ? "#4f4637" : "#d4c094";
      ctx.lineWidth = 32;
      ctx.stroke();

      // 3. Sunlit cream-gravel cobblestone road core
      traceRoad(topY, botY);
      ctx.strokeStyle = isNight ? "#3a3730" : "#f4ead0";
      ctx.lineWidth = 26;
      ctx.stroke();

      // 4. Warm golden walked-trail radiance behind the chick
      const walkEnd = Math.min(botY, Math.max(topY + 12, chickY + 4));
      traceRoad(topY, walkEnd);
      ctx.strokeStyle = isNight ? "rgba(214, 168, 76, 0.24)" : "rgba(242, 206, 120, 0.38)";
      ctx.lineWidth = 22;
      ctx.stroke();

      // 5. Hand-dotted cobblestones, clover dots & seasonal fallen leaves along the sweeping bends
      for (let y = 10; y <= botY - 12; y += 12) {
        const px = Math.round(pathX(y));
        const seed = (y * 37) % 100;
        // Cobblestone pebbles inside the road
        const sx = px - 9 + (seed % 14);
        ctx.fillStyle = y <= chickY
          ? (isNight ? "rgba(180, 144, 84, 0.55)" : "rgba(206, 168, 92, 0.58)")
          : (isNight ? "rgba(110, 102, 88, 0.45)" : "rgba(196, 178, 138, 0.55)");
        ctx.fillRect(sx, y, 5 + (seed % 3), 3);
        if (seed % 2 === 0) {
          ctx.fillStyle = isNight ? "rgba(255, 245, 220, 0.14)" : "rgba(255, 253, 244, 0.78)";
          ctx.fillRect(px - 6 + ((seed * 3) % 10), y + 4, 4, 2);
        }

        // Seasonal wildflowers & fallen leaves nestled on both grass banks
        if (y % 24 === 0) {
          const side = (y / 24) % 2 === 0 ? -1 : 1;
          const fx = px + side * (19 + (seed % 14));
          const ratio = y / Math.max(1, trailH);
          if (ratio > 0.18 && ratio < 0.42) {
            // 2025 autumn amber maple leaves
            ctx.fillStyle = seed % 2 === 0 ? "#df8436" : "#e8b34c";
            ctx.fillRect(fx, y, 5, 3);
          } else if (ratio > 0.42 && ratio < 0.62) {
            // 2023 bamboo leaves
            ctx.fillStyle = "#76b072";
            ctx.fillRect(fx, y, 6, 2);
          } else if (ratio > 0.62 && ratio < 0.84) {
            // 2021 fallen pink cherry blossom petals
            ctx.fillStyle = seed % 2 === 0 ? "#f4adc5" : "#fde0eb";
            ctx.fillRect(fx, y, 4, 3);
          } else {
            // Meadow daisies & buttercups
            ctx.fillStyle = side > 0 ? "#f2c652" : "#fffcf2";
            ctx.fillRect(fx, y, 3, 3);
          }
        }
      }

      // Soft bottom trail fade into cotton paper
      const botGrad = ctx.createLinearGradient(0, botY - 58, 0, botY + 12);
      botGrad.addColorStop(0, "rgba(250, 246, 235, 0)");
      botGrad.addColorStop(1, isNight ? "#181e29" : "#faf6eb");
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, botY - 58, TRAIL_W, 74);

      // 6. Fading pixel pawprints
      for (let i = pawprints.length - 1; i >= 0; i--) {
        const pp = pawprints[i];
        pp.alpha -= 0.004;
        if (pp.alpha <= 0) {
          pawprints.splice(i, 1);
          continue;
        }
        ctx.fillStyle = isNight
          ? `rgba(242, 190, 84, ${(pp.alpha * 0.65).toFixed(2)})`
          : `rgba(138, 94, 42, ${(pp.alpha * 0.52).toFixed(2)})`;
        ctx.fillRect(Math.round(pp.x) - 2, Math.round(pp.y), 3, 2);
        ctx.fillRect(Math.round(pp.x) + 1, Math.round(pp.y) - 2, 2, 2);
      }

      // 7. LUSH OVERLAPPING 《等一个蛋》 PIXEL GROVES & DIRECTIONAL SIGNPOSTS ALONG EVERY CURVE
      const sway = Math.sin(ts * 0.0022) * 1.4;

      // Top trailhead welcoming grove right beneath the navbar!
      const tx0 = pathX(56);
      drawSpriteProp(ctx, props.wisdomTree, tx0 - 52, 82, 68, 68);
      drawSpriteProp(ctx, props.wisdomTree, tx0 + 48, 96, 58, 58);
      drawSpriteProp(ctx, props.bush, tx0 - 26, 62, 28, 28);
      drawSpriteProp(ctx, props.grass, tx0 + 26, 48, 20, 20);

      signpostBoxes = [];
      chapterYs.forEach((cy, idx) => {
        const bx = pathX(cy);
        const artOnLeft = idx % 2 === 0;
        const signDir = artOnLeft ? -1 : 1;
        const opp = -signDir;
        const sx = bx + signDir * 24;
        const sy = cy - 4;
        const linkInfo = chapterPrimaryLinks[idx];
        if (linkInfo && linkInfo.href) {
          signpostBoxes.push({ idx, x: sx - 28, y: sy - 16, w: 56, h: 36, sx, sy });
        }

        // Crisp clickable terracotta wooden arrow signpost planted right beside the curve pointing at the artwork
        drawSignpost(ctx, sx, sy, signDir, isNight, hoveredSignpostIdx === idx, linkInfo ? linkInfo.label : "");

        if (idx === 0) {
          // 2026: Dense Golden Meadow Grove + Cozy Cottage + Bushes
          drawSpriteProp(ctx, props.wisdomTree, bx + opp * 52, cy - 18, 76, 76);
          drawSpriteProp(ctx, props.wisdomTree, bx + opp * 66, cy + 44, 54, 54);
          drawSpriteProp(ctx, props.cozyCottage, bx + signDir * 58, cy + 84, 58, 58);
          drawSpriteProp(ctx, props.bush, bx + opp * 34, cy + 52, 32, 32);
          drawSpriteProp(ctx, props.bush, bx + signDir * 34, cy - 52, 26, 26);
          drawSpriteProp(ctx, props.grass, bx + signDir * 28, cy + 28, 20, 20);
        } else if (idx === 1) {
          // 2025: Lush Autumn Maple Grove + Warm Lantern Cottage + Cyber Wooden Fish
          drawSpriteProp(ctx, props.autumnTree, bx + opp * 52, cy - 14, 76, 76);
          drawSpriteProp(ctx, props.autumnTree, bx + opp * 64, cy + 62, 58, 58);
          drawSpriteProp(ctx, props.autumnTree, bx + signDir * 52, cy - 58, 52, 52);
          drawSpriteProp(ctx, props.nightCottage, bx + signDir * 56, cy + 78, 56, 56);
          drawSpriteProp(ctx, props.woodenFish, bx + opp * 32, cy + 26, 28, 28);
          drawSpriteProp(ctx, props.bush, bx + opp * 36, cy + 92, 28, 28);
        } else if (idx === 2) {
          // 2023: Lush Emerald Bamboo Groves + Curious Stone + Blueberry Bushes
          drawPixelTree(ctx, bx + opp * 42, cy - 18, "bamboo", sway, isNight);
          drawPixelTree(ctx, bx + opp * 58, cy + 36, "bamboo", -sway, isNight);
          drawPixelTree(ctx, bx + signDir * 48, cy - 48, "bamboo", -sway, isNight);
          drawSpriteProp(ctx, props.wisdomTree, bx + signDir * 58, cy + 76, 62, 62);
          drawSpriteProp(ctx, props.stone, bx + opp * 34, cy + 54, 30, 30);
          drawSpriteProp(ctx, props.blueberry, bx + signDir * 36, cy + 32, 30, 30);
        } else if (idx === 3) {
          // 2021: Dreamy Cherry Blossom Grove + Spring Cottage + Chicken Coop
          drawSpriteProp(ctx, props.sakuraTree, bx + opp * 52, cy - 12, 76, 76);
          drawSpriteProp(ctx, props.sakuraTree, bx + opp * 64, cy + 68, 58, 58);
          drawSpriteProp(ctx, props.sakuraTree, bx + signDir * 54, cy - 58, 54, 54);
          drawSpriteProp(ctx, props.springCottage, bx + signDir * 56, cy + 76, 56, 56);
          drawSpriteProp(ctx, props.coop, bx + opp * 36, cy + 34, 42, 42);
        } else {
          // 2018: Deep Starry Pine Forest + Flickering Campfire
          drawSpriteProp(ctx, props.pineTree, bx + opp * 50, cy - 12, 74, 74);
          drawSpriteProp(ctx, props.pineTree, bx + signDir * 54, cy + 56, 64, 64);
          drawSpriteProp(ctx, props.pineTree, bx + opp * 58, cy + 78, 56, 56);
          drawSpriteProp(ctx, props.pineTree, bx + signDir * 48, cy - 54, 52, 52);
          const fx = Math.round(bx + opp * 28);
          const fy = Math.round(cy + 20);
          ctx.fillStyle = "rgba(244, 178, 66, 0.28)";
          ctx.fillRect(fx - 9, fy - 9, 18, 18);
          ctx.fillStyle = "#7a4e2a";
          ctx.fillRect(fx - 4, fy + 2, 8, 3);
          ctx.fillStyle = Math.sin(ts * 0.015) > 0 ? "#ffcf5c" : "#f4983a";
          ctx.fillRect(fx - 2, fy - 4, 4, 6);
          ctx.fillStyle = "#fff8d6";
          ctx.fillRect(fx - 1, fy - 2, 2, 3);
        }
      });

      // Transitional mid-bend groves linking every chapter smoothly
      for (let i = 0; i < chapterYs.length - 1; i++) {
        const my = Math.round((chapterYs[i] + chapterYs[i + 1]) * 0.5);
        const mx = pathX(my);
        const side = i % 2 === 0 ? 1 : -1;
        const treeSprite = i === 0 ? props.autumnTree : i === 1 ? props.wisdomTree : i === 2 ? props.sakuraTree : props.pineTree;
        drawSpriteProp(ctx, treeSprite, mx + side * 52, my + 12, 52, 52);
        drawSpriteProp(ctx, props.bush, mx - side * 36, my + 8, 28, 28);
        drawSpriteProp(ctx, props.grass, mx + side * 26, my - 18, 18, 18);
      }

      // 5. LIVE ANIMATED PIXEL CHICK STANDING DIRECTLY ON THE WINDING TRAIL (No Circle Badge!)
      const activeSheet = chickImgs[currentChapterIdx] || chickImgs[0];
      const drawChickSize = 68;
      // Soft elliptical ground shadow under chick's little feet
      const shadowScale = Math.max(0.55, 1 + hopY / 42);
      ctx.fillStyle = isNight ? "rgba(8, 10, 16, 0.45)" : "rgba(48, 36, 16, 0.26)";
      ctx.beginPath();
      ctx.ellipse(Math.round(cx), Math.round(chickY + 3), 16 * shadowScale, 4.5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      if (activeSheet && activeSheet.complete && activeSheet.naturalWidth >= 288) {
        const row = walking && !reduceMotion ? 1 : 0;
        const frames = row === 1 ? 6 : 4;
        const fps = row === 1 ? 10 : 4;
        const frameIdx = reduceMotion ? 0 : Math.floor((animClock / 1000) * fps) % frames;
        const bob = walking && !reduceMotion ? Math.sin(animClock * 0.018) * 2.5 : 0;

        ctx.save();
        ctx.translate(Math.round(cx), Math.round(chickY - 26 + hopY + bob));
        ctx.scale(chickFacing, 1);
        ctx.drawImage(
          activeSheet,
          frameIdx * 48,
          row * 48,
          48,
          48,
          -drawChickSize / 2,
          -drawChickSize / 2,
          drawChickSize,
          drawChickSize
        );
        ctx.restore();

        // Delicate pulsing golden pixel sparkle above the idle chick before first click
        if (!hasClickedChick && !walking && !reduceMotion) {
          const pulse = 0.5 + 0.5 * Math.sin(ts * 0.0048);
          const sx = Math.round(cx + 22);
          const sy = Math.round(chickY - 50 - pulse * 3);
          ctx.fillStyle = `rgba(244, 194, 79, ${(0.35 + pulse * 0.55).toFixed(2)})`;
          ctx.fillRect(sx - 1, sy - 4, 2, 8);
          ctx.fillRect(sx - 4, sy - 1, 8, 2);
          ctx.fillStyle = `rgba(255, 250, 230, ${(0.45 + pulse * 0.5).toFixed(2)})`;
          ctx.fillRect(sx - 1, sy - 1, 2, 2);
        }
      }

      // 6. Click/Morph Golden Egg & Pixel Sparkle Bursts on the Trail
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.14;
        b.life -= 0.028;
        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, b.life);
        if (b.egg && eggImg.complete && eggImg.naturalWidth) {
          ctx.drawImage(eggImg, Math.round(b.x - 10), Math.round(b.y - 10), 20, 20);
        } else {
          ctx.fillStyle = "#f4c24f";
          ctx.fillRect(Math.round(b.x), Math.round(b.y), b.size, b.size);
        }
        ctx.globalAlpha = 1;
      }

      ctx.restore();

      // Sync interactive click target & floating speech bubble directly to live chick coordinates
      if (chickOverlay) {
        const offsetX = Math.round(cx - TRAIL_W * 0.5);
        chickOverlay.style.transform = `translate3d(${offsetX}px, ${Math.round(chickY - 28 + hopY)}px, 0)`;
        // Place speech bubble on the typography side (away from the artwork!)
        chickOverlay.dataset.bubbleSide = currentChapterIdx % 2 === 0 ? "right" : "left";
      }
    }

    measureStage();
    updateJourneyOnScroll(false);

    // Interactive Clickable Trail Signposts (Hover highlight + click to open chapter deliverable)
    if (stage && trailCanvas) {
      function hitSignpost(ev) {
        if (window.innerWidth <= 860 || !signpostBoxes.length) return -1;
        if (ev.target && ev.target.closest && ev.target.closest("a, button")) return -1;
        const tr = trailCanvas.getBoundingClientRect();
        const lx = ev.clientX - tr.left;
        const ly = ev.clientY - tr.top;
        if (lx < 0 || lx > tr.width || ly < 0 || ly > tr.height) return -1;
        for (let i = 0; i < signpostBoxes.length; i++) {
          const b = signpostBoxes[i];
          if (lx >= b.x && lx <= b.x + b.w && ly >= b.y && ly <= b.y + b.h) return b.idx;
        }
        return -1;
      }
      stage.addEventListener("mousemove", (ev) => {
        const hit = hitSignpost(ev);
        if (hit !== hoveredSignpostIdx) {
          hoveredSignpostIdx = hit;
          stage.style.cursor = hit >= 0 ? "pointer" : "";
        }
      }, { passive: true });
      stage.addEventListener("mouseleave", () => {
        hoveredSignpostIdx = -1;
        stage.style.cursor = "";
      });
      stage.addEventListener("click", (ev) => {
        const hit = hitSignpost(ev);
        if (hit < 0) return;
        const info = chapterPrimaryLinks[hit];
        if (!info || !info.href) return;
        const box = signpostBoxes.find((b) => b.idx === hit);
        if (box) spawnCanvasBurst(box.sx, box.sy + 10, false);
        if (info.external) window.open(info.href, "_blank", "noopener");
        else window.location.href = info.href;
      });
    }

    if (typeof ResizeObserver !== "undefined" && stage) {
      new ResizeObserver(() => {
        measureStage();
        updateJourneyOnScroll(false);
      }).observe(stage);
    }
    window.addEventListener("resize", () => {
      measureStage();
      updateJourneyOnScroll(false);
    }, { passive: true });

    let scrollQueued = false;
    window.addEventListener("scroll", () => {
      if (!scrollQueued) {
        scrollQueued = true;
        window.requestAnimationFrame(() => {
          scrollQueued = false;
          updateJourneyOnScroll(true);
        });
      }
    }, { passive: true });

    // Unified 30fps / 60fps animation loop for Center Pixel Trail + Handcrafted Seasonal Painting Particles
    const fxCanvases = Array.from(chapterList.querySelectorAll(".plate-fx-canvas"));
    const visibleSet = new Set();
    const fxStates = new Map();
    const trailNotes = [];
    let lastTrailNoteAt = 0;

    function initParticles(canvas) {
      const w = canvas.clientWidth || 480;
      const h = canvas.clientHeight || 270;
      canvas.width = Math.round(w);
      canvas.height = Math.round(h);
      const season = canvas.dataset.season || "meadow";
      const isNight = document.documentElement.dataset.theme === "night";
      fxStates.set(canvas, createSeasonState(season, w, h, isNight, 0.85));
    }

    if (fxCanvases.length && typeof IntersectionObserver !== "undefined") {
      const fxObs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            if (!fxStates.has(en.target)) initParticles(en.target);
            visibleSet.add(en.target);
          } else {
            visibleSet.delete(en.target);
          }
        });
      }, { threshold: 0.05 });
      fxCanvases.forEach((c) => fxObs.observe(c));
      new MutationObserver(() => {
        fxStates.clear();
        visibleSet.forEach((c) => initParticles(c));
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    let lastFrame = 0;
    function tickJourney(ts) {
      if (!document.hidden) {
        const dt = lastFrame ? Math.min(50, ts - lastFrame) : 16;
        const motionOn = isMotionActive();
        const activeMotion = Math.abs(targetChickY - chickY) > 0.4 || hopY < 0 || bursts.length > 0;
        if (activeMotion || ts - lastFrame >= 34) {
          lastFrame = ts;
          animClock += dt;
          renderTrailCanvas(ts);

          // Spawn delicate floating pixel musical notes above the trail chick when BGM is playing!
          if (motionOn && trailCanvas && window.innerWidth > 860 && isMusicPlaying() && ts - lastTrailNoteAt > 1700) {
            lastTrailNoteAt = ts;
            trailNotes.push({
              x: pathX(chickY) + (Math.random() > 0.5 ? 20 : -20),
              y: chickY - 46,
              vy: -0.52,
              ph: Math.random() * Math.PI * 2,
              life: 1,
              glyph: Math.random() > 0.45 ? "♪" : "♫"
            });
          }
          if (trailCanvas && trailNotes.length && window.innerWidth > 860) {
            const tctx = trailCanvas.getContext("2d");
            if (tctx) {
              const dpr = Math.min(2, window.devicePixelRatio || 1);
              tctx.save();
              tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
              tctx.font = "700 14px Georgia, serif";
              for (let i = trailNotes.length - 1; i >= 0; i--) {
                const n = trailNotes[i];
                n.ph += 0.08;
                n.y += n.vy;
                n.x += Math.sin(n.ph) * 0.45;
                n.life -= 0.018;
                if (n.life <= 0) { trailNotes.splice(i, 1); continue; }
                tctx.fillStyle = `rgba(217, 138, 31, ${Math.min(0.95, n.life * 1.2).toFixed(2)})`;
                tctx.fillText(n.glyph, Math.round(n.x), Math.round(n.y));
              }
              tctx.restore();
            }
          }

          if (motionOn) {
            visibleSet.forEach((canvas) => {
              let st = fxStates.get(canvas);
              if (!st) { initParticles(canvas); st = fxStates.get(canvas); }
              const ctx = canvas.getContext("2d");
              if (!ctx || !st) return;
              stepAndDrawSeason(ctx, st, ts, null);
            });
          }
        }
      }
      window.requestAnimationFrame(tickJourney);
    }
    renderTrailCanvas(0);
    window.requestAnimationFrame(tickJourney);

    // Auto-Walk Tour button: lets the pixel chick gently walk visitors down all 5 chapters
    function stopAutoWalk() {
      isAutoWalking = false;
      if (autoWalkRaf) window.cancelAnimationFrame(autoWalkRaf);
      autoWalkRaf = 0;
      if (chickSprite) chickSprite.dataset.state = "idle";
      if (autoWalkBtn) {
        autoWalkBtn.setAttribute("aria-pressed", "false");
        const sp = autoWalkBtn.querySelector("span");
        if (sp) sp.textContent = sp.dataset.idleLabel || "";
      }
    }

    if (autoWalkBtn) {
      autoWalkBtn.addEventListener("click", () => {
        if (isAutoWalking) {
          stopAutoWalk();
          return;
        }
        isAutoWalking = true;
        autoWalkBtn.setAttribute("aria-pressed", "true");
        const sp = autoWalkBtn.querySelector("span");
        if (sp) sp.textContent = sp.dataset.activeLabel || "";
        if (chickSprite && !reduceMotion) chickSprite.dataset.state = "walk";

        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (window.scrollY >= maxScroll - 40) {
          window.scrollTo({ top: 0, behavior: "auto" });
        }

        let lastTs = 0;
        function stepWalk(ts) {
          if (!isAutoWalking) return;
          if (!lastTs) lastTs = ts;
          const dt = Math.min(40, ts - lastTs);
          lastTs = ts;
          const nextY = window.scrollY + dt * 0.145;
          const limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight - 8);
          if (nextY >= limit) {
            window.scrollTo(0, limit);
            stopAutoWalk();
            hopVel = -7.5;
            spawnCanvasBurst(pathX(chickY), chickY, true);
            return;
          }
          window.scrollTo(0, nextY);
          autoWalkRaf = window.requestAnimationFrame(stepWalk);
        }
        autoWalkRaf = window.requestAnimationFrame(stepWalk);
      });

      window.addEventListener("wheel", () => { if (isAutoWalking) stopAutoWalk(); }, { passive: true });
      window.addEventListener("touchstart", () => { if (isAutoWalking) stopAutoWalk(); }, { passive: true });
    }
  }

  // =========================================================================
  // 3. /works/ Editorial Archive Instant Search & Filter Tabs
  // =========================================================================
  const worksWrap = document.getElementById("works-archive");
  if (worksWrap) {
    const input = document.getElementById("works-search-input");
    const tabs = Array.from(worksWrap.querySelectorAll("[data-archive-tab]"));
    const rows = Array.from(worksWrap.querySelectorAll(".works-row"));
    const countEl = document.getElementById("works-result-count");
    const emptyEl = document.getElementById("works-empty");
    let activeTab = "all";

    function applyFilter() {
      const q = (input ? input.value : "").trim().toLowerCase();
      let shown = 0;
      rows.forEach((row) => {
        const matchTab = activeTab === "all" || row.dataset.kind === activeTab;
        const hay = (row.dataset.search || "").toLowerCase();
        const matchQ = !q || hay.includes(q);
        const vis = matchTab && matchQ;
        row.hidden = !vis;
        if (vis) shown += 1;
      });
      if (countEl) {
        countEl.textContent = isEn ? `${shown} shown` : `当前显示 ${shown} 项`;
      }
      if (emptyEl) emptyEl.hidden = shown > 0;
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.archiveTab || "all";
        tabs.forEach((t) => {
          const act = t === btn;
          t.classList.toggle("is-active", act);
          t.setAttribute("aria-selected", String(act));
        });
        applyFilter();
      });
    });

    if (input) input.addEventListener("input", applyFilter);

    const params = new URLSearchParams(window.location.search);
    const reqTab = params.get("tab");
    if (reqTab) {
      const matchBtn = tabs.find((b) => b.dataset.archiveTab === reqTab);
      if (matchBtn) matchBtn.click();
    } else {
      applyFilter();
    }
    if (params.get("search") === "1" && input) {
      window.setTimeout(() => input.focus(), 60);
    }
  }

  // =========================================================================
  // 4. Editorial Scroll Reveal Cascade (Graceful, Instant Above-the-Fold)
  // =========================================================================
  (function initEditorialReveals() {
    if (!isMotionActive() || typeof IntersectionObserver === "undefined") return;
    const targets = Array.from(document.querySelectorAll(
      ".almanac-section .section-bar, .almanac-section .paper-entry:not([hidden]), .almanac-section .work-card:not([hidden]), .almanac-section .grant-row, .almanac-section .pulse-notebook, .almanac-section .honors-notebook, .almanac-collab .collab-product-card, .almanac-collab .collab-dir-card, .almanac-collab .collab-contact-card"
    ));
    if (!targets.length) return;

    const vh = window.innerHeight || 900;
    targets.forEach((el) => {
      el.classList.add("reveal-item");
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.94) {
        el.classList.add("is-revealed");
      }
    });
    document.documentElement.classList.add("motion-ready");

    const revObs = new IntersectionObserver((entries) => {
      let batch = 0;
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.style.setProperty("--reveal-delay", Math.min(200, batch * 42) + "ms");
          en.target.classList.add("is-revealed");
          revObs.unobserve(en.target);
          batch += 1;
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -24px 0px" });

    targets.forEach((el) => {
      if (!el.classList.contains("is-revealed")) revObs.observe(el);
    });
  })();
})();
