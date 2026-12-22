/* Scholar × Creator Pixel Almanac Interactive Engine
   - Legacy hash redirect (/#publications -> /cv/#publications)
   - Global '/' archive search shortcut
   - Hero Pixel Field-Postcard (5 tactile year stamps, directional brush wash, hover soft-light, Day/Night sync)
   - Homepage Inline Publication Filter (Selected / First-Co-first / 2026 / All 13)
   - Homepage Inline Works Track Filter (All / Indie Games / Platforms)
   - Independent Lab-Notebook Output Pulse SVG Chart (Cum / Annual, crosshair scrub, synced softly with postcard)
   - Native <dialog> cotton-paper modals + clipboard copy
   - /journey/ chapter spy tabs
   - /works/ 44-entry instant search & category filter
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

    // 1B. Homepage Works Track Filter
    const workBtns = Array.from(document.querySelectorAll("[data-work-filter]"));
    const workCards = Array.from(document.querySelectorAll("#home-works-grid .work-card"));
    if (workBtns.length && workCards.length) {
      workBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const track = btn.dataset.workFilter || "all";
          workBtns.forEach((b) => {
            const act = b === btn;
            b.classList.toggle("is-active", act);
            b.setAttribute("aria-selected", String(act));
          });
          workCards.forEach((card) => {
            card.hidden = track !== "all" && card.dataset.track !== track;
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

      // Preload all 5 milestone plates
      milestones.forEach((m) => {
        const pre = new Image();
        pre.src = m.image;
      });

      function showMilestone(idx, animate, syncPulse) {
        const total = milestones.length;
        const nextIdx = ((idx % total) + total) % total;
        const goingBack = nextIdx < activeMs;
        const changed = nextIdx !== activeMs;
        activeMs = nextIdx;
        const ms = milestones[activeMs];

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
          const cat = isEn ? p.cat_en : p.cat_zh;
          const status = isEn ? p.status_en : p.status_zh;
          const desc = isEn ? p.desc_en : p.desc_zh;
          const pUrl = (isEn && p.primary_url_en) ? p.primary_url_en : p.primary_url;
          const pLbl = isEn ? p.primary_label_en : p.primary_label_zh;
          const sUrl = isEn ? p.secondary_url_en : p.secondary_url_zh;
          const sLbl = isEn ? p.secondary_label_en : p.secondary_label_zh;
          const isExtP = pUrl && pUrl.startsWith("http");
          const isExtS = sUrl && sUrl.startsWith("http");
          const allUrl = isEn ? "/en/works/?tab=projects" : "/works/?tab=projects";
          const allLbl = isEn ? "Browse all 16 projects →" : "查看全部 16 项作品 →";

          detailContent.innerHTML =
            `<p class="paper-modal__kicker">${escHtml(p.date)} / ${escHtml(cat)}</p>` +
            `<h2 id="detail-modal-title">${escHtml(name)}</h2>` +
            `<span class="paper-modal__status${p.status_kind === "soon" ? " paper-modal__status--soon" : ""}">${escHtml(status)}</span>` +
            `<div class="paper-modal__media"><img src="${escHtml(p.image)}" alt="${escHtml(name)}" width="1440" height="810"></div>` +
            `<p class="paper-modal__text">${escHtml(desc)}</p>` +
            `<div class="paper-modal__actions">` +
              `<a class="paper-btn paper-btn--primary" href="${escHtml(pUrl)}"${isExtP ? ' target="_blank" rel="noopener"' : ""}>${escHtml(pLbl)} ↗</a>` +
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
            `<h2 id="detail-modal-title">${escHtml(title)}</h2>` +
            `<p class="paper-modal__text">${escHtml(desc)}</p>` +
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
  // 2. /journey/ Chapter Index Scroll Spy + Theme-aware Plate Swap
  // =========================================================================
  const chapterList = document.getElementById("journey-chapters");
  if (chapterList) {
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
    if ("IntersectionObserver" in window) {
      const cards = Array.from(chapterList.querySelectorAll(".chapter-card"));
      const tabs = Array.from(document.querySelectorAll("[data-chapter-target]"));
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.chapter;
            tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.chapterTarget === id));
          }
        });
      }, { rootMargin: "-20% 0px -60% 0px", threshold: 0.05 });
      cards.forEach((c) => spy.observe(c));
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
