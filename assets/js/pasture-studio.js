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

  // 0. Legacy bookmark compatibility: /#publications etc. -> /cv/#publications
  const legacyHashes = new Set([
    "#experience", "#publications", "#projects", "#projects-live", "#projects-indie",
    "#projects-wip", "#grants", "#services", "#awards", "#teaching",
    "#waiting-for-an-egg", "#word-egg-workshop", "#sanguo-sandtable", "#egg-review"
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
        sorted.forEach((row) => {
          let show = true;
          if (mode === "featured") show = row.dataset.featured === "true";
          else if (mode === "lead") show = row.dataset.lead === "true";
          else if (mode === "2026") show = row.dataset.year === "2026";
          row.hidden = !show;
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
          workCards.forEach((card) => {
            let show = true;
            if (mode === "featured") show = card.dataset.featured === "true";
            else if (mode !== "all") show = card.dataset.group === mode;
            card.hidden = !show;
          });
        });
      });
    }

    // 1C. Hero Pixel Field-Postcard + Lab-Notebook Pulse Chart
    if (hub && Array.isArray(hub.milestones) && hub.milestones.length) {
      const milestones = hub.milestones;
      let activeMs = milestones.length - 1;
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
      const stampTabs = Array.from(document.querySelectorAll("[data-ms-idx]"));
      const heroChickBtn = document.getElementById("hero-meadow-chick");
      const heroChickSprite = document.getElementById("hero-chick-sprite");
      const heroChickTip = document.getElementById("hero-chick-tip");
      let heroQuoteIdx = 0;

      // Preload all 5 milestone plates
      milestones.forEach((m) => {
        const pre = new Image();
        pre.src = m.image;
      });

      if (heroChickBtn) {
        heroChickBtn.addEventListener("click", () => {
          heroChickBtn.classList.remove("is-hopping");
          void heroChickBtn.offsetWidth;
          heroChickBtn.classList.add("is-hopping");
          window.setTimeout(() => heroChickBtn.classList.remove("is-hopping"), 540);
          const ms = milestones[activeMs];
          if (ms && heroChickTip) {
            const qs = isEn ? ms.quotes_en : ms.quotes_zh;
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

      function showMilestone(idx, animate, syncPulse) {
        const total = milestones.length;
        const nextIdx = ((idx % total) + total) % total;
        const goingBack = nextIdx < activeMs;
        const changed = nextIdx !== activeMs;
        activeMs = nextIdx;
        const ms = milestones[activeMs];
        heroQuoteIdx = 0;
        if (heroChickSprite && ms.chick_sprite) {
          heroChickSprite.style.backgroundImage = `url('${ms.chick_sprite}')`;
        }
        if (heroChickTip) {
          heroChickTip.textContent = isEn ? ms.chick_name_en : ms.chick_name_zh;
        }

        stampTabs.forEach((btn) => {
          const act = parseInt(btn.dataset.msIdx, 10) === activeMs;
          btn.classList.toggle("is-active", act);
          btn.setAttribute("aria-selected", String(act));
        });

        const chapterHref = (isEn ? "/en/journey/#chapter-" : "/journey/#chapter-") + ms.year;
        if (yearEl) {
          yearEl.textContent = ms.year;
          if (yearEl.tagName === "A") yearEl.setAttribute("href", chapterHref);
        }
        if (journeyLinkEl) journeyLinkEl.setAttribute("href", chapterHref);
        if (titleEl) titleEl.textContent = isEn ? ms.title_en : ms.title_zh;
        if (placeEl) placeEl.textContent = isEn ? ms.place_en : ms.place_zh;

        if (plateName && animate && changed) {
          plateName.classList.remove("is-entering");
          void plateName.offsetWidth;
          plateName.classList.add("is-entering");
        }

        const isNight = document.documentElement.dataset.theme === "night";
        const displayImg = (isNight && ms.image_night) ? ms.image_night : ms.image;

        if (imgA && imgB && layers) {
          if (unfoldTimer) {
            window.clearTimeout(unfoldTimer);
            unfoldTimer = 0;
          }
          if (!animate || !changed) {
            const cur = frontSlot === "a" ? imgA : imgB;
            const other = frontSlot === "a" ? imgB : imgA;
            cur.src = displayImg;
            cur.alt = ms.year + " " + (isEn ? ms.title_en : ms.title_zh);
            cur.className = "yearbook__img is-current";
            other.className = "yearbook__img is-standby";
          } else {
            layers.dataset.back = String(goingBack);
            const incoming = frontSlot === "a" ? imgB : imgA;
            const outgoing = frontSlot === "a" ? imgA : imgB;
            incoming.src = displayImg;
            incoming.alt = ms.year + " " + (isEn ? ms.title_en : ms.title_zh);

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

        if (syncPulse !== false && typeof syncPulseToYear === "function") {
          syncPulseToYear(ms.year);
        }
      }

      // Sync night-mode artwork when theme toggles on 2026
      new MutationObserver(() => {
        const ms = milestones[activeMs];
        if (ms && ms.image_night) {
          const isNight = document.documentElement.dataset.theme === "night";
          const cur = frontSlot === "a" ? imgA : imgB;
          if (cur) cur.src = isNight ? ms.image_night : ms.image;
        }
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

      // Pointer hover soft-light tracking on postcard
      if (canvasEl) {
        canvasEl.addEventListener("pointermove", (ev) => {
          const rect = canvasEl.getBoundingClientRect();
          const mx = ((ev.clientX - rect.left) / rect.width) * 100;
          const my = ((ev.clientY - rect.top) / rect.height) * 100;
          canvasEl.style.setProperty("--mx", mx.toFixed(1) + "%");
          canvasEl.style.setProperty("--my", my.toFixed(1) + "%");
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
        const maxVal = pulseMode === "cum" ? 30 : 10;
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
        if (readoutEl) {
          readoutEl.textContent = isEn ? row.summary_en : row.summary_zh;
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
          const yLabels = pulseMode === "cum" ? [30, 20, 10, 0] : [10, 7, 3, 0];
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
          const name = isEn ? p.name_en : p.name_zh;
          const cat = isEn ? (p.cat_en || p.tier_en) : (p.cat_zh || p.tier_zh);
          const status = isEn ? (p.status_en || p.tier_en) : (p.status_zh || p.tier_zh);
          const desc = isEn ? (p.full_desc_en || p.desc_en) : (p.full_desc_zh || p.desc_zh);
          const imgSrc = p.image || p.thumb;
          let pUrl = (isEn && (p.primary_url_en || p.url_en)) ? (p.primary_url_en || p.url_en) : (p.primary_url || p.url);
          if (isEn && pUrl && pUrl.startsWith("/cv/")) pUrl = pUrl.replace("/cv/", "/en/cv/");
          const pLbl = isEn ? (p.primary_label_en || "Open") : (p.primary_label_zh || "前往查看");
          const sUrl = isEn ? p.secondary_url_en : p.secondary_url_zh;
          const sLbl = isEn ? p.secondary_label_en : p.secondary_label_zh;
          const isExtP = pUrl && pUrl.startsWith("http");
          const isExtS = sUrl && sUrl.startsWith("http");
          const allUrl = isEn ? "/en/works/?tab=projects" : "/works/?tab=projects";
          const allLbl = isEn ? "Browse all 18 projects →" : "查看全部 18 项作品 →";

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
          const title = isEn ? h.title_en : h.title_zh;
          const meta = isEn ? h.meta_en : h.meta_zh;
          const desc = isEn ? h.desc_en : h.desc_zh;
          const lUrl = isEn ? h.link_url_en : h.link_url_zh;
          const lLbl = isEn ? h.link_label_en : h.link_label_zh;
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

  // Clipboard copy buttons inside modals
  document.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy-text");
      const copied = btn.getAttribute("data-copied-label") || "Copied ✓";
      if (!val) return;
      const orig = btn.innerHTML;
      const flash = () => {
        btn.textContent = copied;
        window.setTimeout(() => { btn.innerHTML = orig; }, 1700);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(flash).catch(flash);
      } else {
        flash();
      }
    });
  });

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
    function drawSignpost(ctx, x, y, dir, isNight) {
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
      ctx.fillStyle = isNight ? "#9d4630" : "#b84a31";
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

      chapterYs.forEach((cy, idx) => {
        const bx = pathX(cy);
        const artOnLeft = idx % 2 === 0;
        const signDir = artOnLeft ? -1 : 1;
        const opp = -signDir;

        // Crisp terracotta wooden arrow signpost planted right beside the curve pointing at the artwork
        drawSignpost(ctx, bx + signDir * 24, cy - 4, signDir, isNight);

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

    // Unified 30fps / 60fps animation loop for both the Center Pixel Trail and Seasonal Painting Particles
    const fxCanvases = Array.from(chapterList.querySelectorAll(".plate-fx-canvas"));
    const visibleSet = new Set();
    const fxStates = new Map();

    function initParticles(canvas) {
      const w = canvas.clientWidth || 480;
      const h = canvas.clientHeight || 270;
      canvas.width = Math.round(w);
      canvas.height = Math.round(h);
      const season = canvas.dataset.season || "meadow";
      const count = season === "stars" ? 24 : 16;
      const pts = [];
      for (let i = 0; i < count; i++) {
        pts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: season === "sakura" ? -0.45 - Math.random() * 0.4 : season === "bamboo" ? -0.35 - Math.random() * 0.35 : (Math.random() - 0.5) * 0.22,
          vy: season === "canal" ? -0.22 - Math.random() * 0.28 : season === "sakura" || season === "bamboo" ? 0.32 + Math.random() * 0.42 : (Math.random() - 0.5) * 0.18,
          s: season === "stars" ? 2 + (i % 2) : 3 + (i % 2),
          ph: Math.random() * Math.PI * 2
        });
      }
      fxStates.set(canvas, { season, pts, w, h });
    }

    if (!reduceMotion && fxCanvases.length) {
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
    }

    let lastFrame = 0;
    function tickJourney(ts) {
      if (!document.hidden) {
        const dt = lastFrame ? Math.min(50, ts - lastFrame) : 16;
        const activeMotion = Math.abs(targetChickY - chickY) > 0.4 || hopY < 0 || bursts.length > 0;
        if (activeMotion || ts - lastFrame >= 34) {
          lastFrame = ts;
          animClock += dt;
          renderTrailCanvas(ts);

          if (!reduceMotion) {
            visibleSet.forEach((canvas) => {
              const st = fxStates.get(canvas);
              if (!st) return;
              const ctx = canvas.getContext("2d");
              if (!ctx) return;
              ctx.clearRect(0, 0, st.w, st.h);
              st.pts.forEach((p) => {
                p.ph += 0.055;
                if (st.season !== "stars") {
                  p.x += p.vx + Math.sin(p.ph) * 0.22;
                  p.y += p.vy;
                  if (p.x < -8) p.x = st.w + 6;
                  if (p.x > st.w + 8) p.x = -6;
                  if (p.y < -8) p.y = st.h + 6;
                  if (p.y > st.h + 8) p.y = -6;
                }
                const alpha = st.season === "stars"
                  ? 0.28 + 0.62 * (0.5 + 0.5 * Math.sin(p.ph))
                  : 0.42 + 0.36 * (0.5 + 0.5 * Math.sin(p.ph));
                if (st.season === "sakura") ctx.fillStyle = `rgba(255, 198, 214, ${alpha.toFixed(2)})`;
                else if (st.season === "bamboo") ctx.fillStyle = `rgba(148, 214, 146, ${alpha.toFixed(2)})`;
                else if (st.season === "canal") ctx.fillStyle = `rgba(255, 204, 102, ${alpha.toFixed(2)})`;
                else if (st.season === "stars") ctx.fillStyle = `rgba(255, 248, 214, ${alpha.toFixed(2)})`;
                else ctx.fillStyle = `rgba(255, 232, 134, ${alpha.toFixed(2)})`;
                ctx.fillRect(Math.round(p.x), Math.round(p.y), st.season === "sakura" || st.season === "bamboo" ? p.s + 2 : p.s, p.s);
              });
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
})();
