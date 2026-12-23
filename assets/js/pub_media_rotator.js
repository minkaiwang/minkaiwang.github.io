document.addEventListener('DOMContentLoaded', () => {
  const rotators = document.querySelectorAll('.pub-media-rotator');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  rotators.forEach((rotator) => {
    const intervalMs = Number.parseInt(rotator.dataset.interval || '4000', 10);
    let items = Array.from(rotator.children).filter(
      (el) => el && (el.tagName === 'IMG' || el.tagName === 'VIDEO')
    );

    items = items.filter((el) => {
      if (el.tagName !== 'VIDEO') return true;
      const source = el.querySelector('source');
      const src = source ? source.getAttribute('src') : '';
      return Boolean(src && src.trim());
    });

    if (items.length === 0) return;

    if (items.length === 1) {
      const english = document.documentElement.lang === 'en';
      const projectTitle = rotator.closest('.project-card')?.querySelector('strong');
      if (projectTitle) {
        rotator.setAttribute('role', 'group');
        rotator.setAttribute('aria-label', projectTitle.textContent.trim());
      }
      rotator.dataset.imageIndex = '0';
      if (rotator.dataset.compact === 'true') return;
      const controls = document.createElement('div');
      controls.className = 'media-controls';
      const counter = document.createElement('output');
      counter.className = 'media-counter';
      counter.setAttribute('aria-live', 'off');
      counter.textContent = '01 / 01';
      counter.setAttribute('aria-label', (english ? 'Image ' : '图片 ') + '01 / 01');
      controls.appendChild(counter);
      rotator.appendChild(controls);
      return;
    }

    let idx = 0;
    let timerId = null;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let paused = false;
    let visible = false;
    let inspecting = false;
    let imageTransition = null;
    let progressAnimation = null;
    const progress = document.createElement('span');
    progress.className = 'media-progress';
    progress.setAttribute('aria-hidden', 'true');
    const counter = document.createElement('output');
    counter.className = 'media-counter';
    counter.setAttribute('aria-live', 'off');
    const motionStopped = () => reduceMotion.matches ||
      (document.documentElement.dataset.motion && document.documentElement.dataset.motion !== 'full');

    const clearTimer = () => {
      if (timerId) window.clearTimeout(timerId);
      timerId = null;
      if (progressAnimation) progressAnimation.cancel();
      progressAnimation = null;
    };

    const advance = (manual = false) => {
      idx = (idx + 1) % items.length;
      show(idx, manual === true);
      scheduleNext();
    };

    const show = (newIdx, manual = false) => {
      if (imageTransition) imageTransition.cancel();
      counter.setAttribute('aria-live', manual ? 'polite' : 'off');
      counter.textContent = String(newIdx + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
      counter.setAttribute('aria-label', (document.documentElement.lang === 'en' ? 'Image ' : '图片 ') + counter.textContent);
      const changed = rotator.dataset.imageIndex !== undefined && Number(rotator.dataset.imageIndex) !== newIdx;
      rotator.dataset.imageIndex = String(newIdx);
      items.forEach((el, i) => {
        const active = i === newIdx;
        el.style.display = active ? 'block' : 'none';

        if (el.tagName === 'VIDEO') {
          if (active) {
            el.loop = false;
            el.removeAttribute('loop');
            el.currentTime = 0;
            const p = el.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } else {
            el.pause();
            el.currentTime = 0;
          }
        }
      });
      if (changed && !motionStopped() && document.documentElement.dataset.effectsQuality !== 'light' && !document.hidden && visible) {
        imageTransition = items[newIdx].animate([{ opacity: .55 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
      }
    };

    const scheduleNext = () => {
      clearTimer();
      if (paused || inspecting || motionStopped() || !visible || document.hidden || document.documentElement.classList.contains('image-viewer-open')) return;

      const current = items[idx];
      if (!current) return;
      const next = items[(idx + 1) % items.length];
      if (next.tagName === 'IMG') next.loading = 'eager';

      if (current.tagName === 'VIDEO') {
        current.addEventListener(
          'ended',
          () => {
            if (items[idx] !== current) return;
            advance();
          },
          { once: true }
        );

        let holdMs = Math.max(intervalMs, 12000);
        const durationSec = current.duration;
        if (Number.isFinite(durationSec) && durationSec > 0) {
          holdMs = Math.max(intervalMs, Math.ceil(durationSec * 1000) + 250);
        } else {
          current.addEventListener(
            'loadedmetadata',
            () => {
              if (items[idx] !== current) return;
              scheduleNext();
            },
            { once: true }
          );
        }

        timerId = window.setTimeout(() => {
          if (items[idx] !== current) return;
          advance();
        }, holdMs);

        return;
      }

      timerId = window.setTimeout(advance, intervalMs);
      if (document.documentElement.dataset.effectsQuality !== 'light') {
        progressAnimation = progress.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: intervalMs, easing: 'linear', fill: 'forwards' });
      }
    };

    const fallbackToImage = () => {
      clearTimer();
      idx = 0;
      show(idx);
      scheduleNext();
    };

    items.forEach((el) => {
      if (el.tagName !== 'VIDEO') return;

      el.addEventListener('error', fallbackToImage, { once: true });
      const source = el.querySelector('source');
      if (source) source.addEventListener('error', fallbackToImage, { once: true });
    });

    const english = document.documentElement.lang === 'en';
    const controls = document.createElement('div');
    controls.className = 'media-controls';
    controls.appendChild(counter);
    controls.appendChild(progress);
    const projectTitle = rotator.closest('.project-card')?.querySelector('strong');
    if (projectTitle) {
      rotator.setAttribute('role', 'group');
      rotator.setAttribute('aria-label', projectTitle.textContent.trim());
    }
    function control(label, icon, handler) {
      const button = document.createElement('button');
      button.type = 'button';
      button.title = label;
      button.setAttribute('aria-label', label);
      const glyph = document.createElement('i');
      glyph.className = 'fas fa-' + icon;
      glyph.setAttribute('aria-hidden', 'true');
      button.appendChild(glyph);
      button.addEventListener('click', handler);
      controls.appendChild(button);
      return button;
    }
    control(english ? 'Previous image' : '上一张图片', 'chevron-left', () => {
      idx = (idx - 1 + items.length) % items.length;
      show(idx, true);
      scheduleNext();
    });
    const pauseButton = control('', 'pause', () => {
      paused = !paused;
      updatePause();
      scheduleNext();
    });
    function updatePause() {
      const stopped = paused || motionStopped();
      const label = motionStopped() ? (english ? 'Visual effects are paused' : '视觉动效已暂停') : paused ? (english ? 'Play slideshow' : '播放轮播') : (english ? 'Pause slideshow' : '暂停轮播');
      pauseButton.title = label;
      pauseButton.setAttribute('aria-label', label);
      pauseButton.disabled = Boolean(motionStopped());
      pauseButton.querySelector('i').className = 'fas fa-' + (stopped ? 'play' : 'pause');
    }
    control(english ? 'Next image' : '下一张图片', 'chevron-right', () => advance(true));
    rotator.appendChild(controls);
    rotator.addEventListener('pointerenter', (event) => {
      if (!finePointer.matches || event.pointerType === 'touch') return;
      inspecting = true;
      scheduleNext();
    });
    rotator.addEventListener('pointerleave', () => {
      if (!inspecting) return;
      inspecting = false;
      scheduleNext();
    });
    rotator.addEventListener('focusin', (event) => {
      if (!event.target.matches(':focus-visible')) return;
      paused = true;
      updatePause();
      scheduleNext();
    });
    rotator.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !event.target.closest('.project-preview, .media-controls button')) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      paused = true;
      updatePause();
      idx = (idx + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
      show(idx, true);
      scheduleNext();
    });
    const syncMotion = () => {
      if ((motionStopped() || document.hidden || document.documentElement.classList.contains('image-viewer-open')) && imageTransition) imageTransition.cancel();
      updatePause();
      scheduleNext();
    };
    reduceMotion.addEventListener('change', syncMotion);
    document.addEventListener('homepage:motionchange', syncMotion);
    document.addEventListener('homepage:gallerychange', syncMotion);
    document.addEventListener('visibilitychange', syncMotion);
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      scheduleNext();
    }).observe(rotator);
    updatePause();
    show(idx);
    scheduleNext();
  });

  const projectFilterBar = document.querySelector('.project-filter-bar');
  const projectGroups = Array.from(document.querySelectorAll('.project-group'));
  if (projectFilterBar && projectGroups.length) {
    const projectButtons = Array.from(projectFilterBar.querySelectorAll('.project-filter-btn'));
    const allCards = projectGroups.reduce((sum, g) => sum + g.querySelectorAll('.project-card').length, 0);
    projectButtons.forEach((btn) => {
      const filter = btn.dataset.filter || 'all';
      const count = filter === 'all'
        ? allCards
        : projectGroups.filter((g) => g.dataset.group === filter).reduce((s, g) => s + g.querySelectorAll('.project-card').length, 0);
      const badge = btn.querySelector('.pub-filter-count');
      if (badge) badge.textContent = String(count);
      btn.addEventListener('click', () => {
        projectButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        projectGroups.forEach((group) => {
          group.hidden = filter !== 'all' && group.dataset.group !== filter;
        });
        window.dispatchEvent(new Event('resize'));
      });
    });
  }

  const pubFilterBar = document.querySelector('.pub-filter-bar');
  const pubWrap = document.getElementById('full-publications');
  if (pubFilterBar && pubWrap) {
    const pubItems = Array.from(pubWrap.querySelectorAll('.full-publication-list > li'));
    const pubGroups = Array.from(pubWrap.querySelectorAll('.pub-tier-group'));
    const filterButtons = Array.from(pubFilterBar.querySelectorAll('.pub-filter-btn'));
    const matchesFilter = (item, filter) => {
      const tier = item.dataset.tier || 'core';
      if (filter === 'all') return true;
      if (filter === 'core') return tier === 'core';
      if (filter === 'general') return tier === 'general';
      if (filter === 'lead') return item.dataset.lead === 'true';
      return item.dataset.year === filter;
    };
    filterButtons.forEach((btn) => {
      const filter = btn.dataset.filter || 'all';
      const count = pubItems.filter((item) => matchesFilter(item, filter)).length;
      const badge = btn.querySelector('.pub-filter-count');
      if (badge) badge.textContent = String(count);
      btn.addEventListener('click', () => {
        filterButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        pubItems.forEach((item) => {
          item.hidden = !matchesFilter(item, filter);
        });
        pubGroups.forEach((grp) => {
          const anyVis = Array.from(grp.querySelectorAll('.full-publication-list > li')).some((li) => !li.hidden);
          grp.hidden = !anyVis;
        });
      });
    });
  }

  const grantFilterBar = document.querySelector('.grant-filter-bar');
  const coreGrants = document.getElementById('core-grants');
  const practiceGrants = document.getElementById('practice-grants');
  if (grantFilterBar && coreGrants) {
    const grantItems = Array.from(coreGrants.querySelectorAll('.grant-item'));
    const practiceCount = practiceGrants ? practiceGrants.querySelectorAll('.grant-practice-item').length : 0;
    const grantButtons = Array.from(grantFilterBar.querySelectorAll('.grant-filter-btn'));
    const countFor = (filter) => {
      if (filter === 'all') return grantItems.length + practiceCount;
      if (filter === 'lead') return grantItems.filter((c) => c.dataset.role === 'lead').length;
      if (filter === 'major') return grantItems.filter((c) => c.dataset.tier === 'major').length;
      if (filter === 'practice') return practiceCount;
      return 0;
    };
    grantButtons.forEach((btn) => {
      const filter = btn.dataset.filter || 'all';
      const badge = btn.querySelector('.pub-filter-count');
      if (badge) badge.textContent = String(countFor(filter));
      btn.addEventListener('click', () => {
        grantButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        if (filter === 'practice') {
          coreGrants.hidden = true;
          if (practiceGrants) {
            practiceGrants.hidden = false;
            practiceGrants.open = true;
          }
        } else {
          coreGrants.hidden = false;
          grantItems.forEach((item) => {
            if (filter === 'all') item.hidden = false;
            else if (filter === 'lead') item.hidden = item.dataset.role !== 'lead';
            else if (filter === 'major') item.hidden = item.dataset.tier !== 'major';
          });
          if (practiceGrants) {
            practiceGrants.hidden = filter !== 'all';
          }
        }
        window.dispatchEvent(new Event('resize'));
      });
    });
  }

  const cvSwitcher = document.getElementById('cv-switcher');
  const cvTabs = cvSwitcher ? Array.from(cvSwitcher.querySelectorAll('.cv-tab[data-cv-target]')) : [];
  const cvSections = Array.from(document.querySelectorAll('[data-cv-tab]'));
  const cvModeBtn = document.getElementById('cv-mode-toggle');
  const cvPager = document.getElementById('cv-pager');
  if (cvSwitcher && cvTabs.length && cvSections.length) {
    const cvReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const tabOrder = cvTabs.map((t) => t.dataset.cvTarget);
    const tabMeta = new Map(cvTabs.map((t) => [
      t.dataset.cvTarget,
      {
        title: (t.querySelector('.cv-tab__title')?.textContent || '').trim(),
        badge: (t.querySelector('.cv-tab__badge')?.textContent || '').trim(),
      },
    ]));
    const pagerPrev = document.getElementById('cv-pager-prev');
    const pagerNext = document.getElementById('cv-pager-next');
    const pagerPrevLabel = document.getElementById('cv-pager-prev-label');
    const pagerNextLabel = document.getElementById('cv-pager-next-label');
    const pagerStatus = document.getElementById('cv-pager-status');
    const pagerTop = document.getElementById('cv-pager-top');

    let currentMode = 'tabs';
    let currentTab = tabOrder[0];

    const scrollToSwitcher = () => {
      const reduce = cvReduceMotion.matches;
      const top = cvSwitcher.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    };

    const updatePager = () => {
      if (!cvPager) return;
      if (currentMode !== 'tabs') {
        cvPager.hidden = true;
        return;
      }
      cvPager.hidden = false;
      const idx = tabOrder.indexOf(currentTab);
      const prevKey = tabOrder[(idx - 1 + tabOrder.length) % tabOrder.length];
      const nextKey = tabOrder[(idx + 1) % tabOrder.length];
      const prevInfo = tabMeta.get(prevKey);
      const nextInfo = tabMeta.get(nextKey);
      if (pagerPrev && prevInfo) {
        pagerPrev.dataset.cvGo = prevKey;
        if (pagerPrevLabel) pagerPrevLabel.textContent = prevInfo.title + (prevInfo.badge ? ' · ' + prevInfo.badge : '');
      }
      if (pagerNext && nextInfo) {
        pagerNext.dataset.cvGo = nextKey;
        if (pagerNextLabel) pagerNextLabel.textContent = nextInfo.title + (nextInfo.badge ? ' · ' + nextInfo.badge : '');
      }
      if (pagerStatus) {
        const curInfo = tabMeta.get(currentTab);
        pagerStatus.textContent = (idx + 1) + ' / ' + tabOrder.length + (curInfo ? ' · ' + curInfo.title : '');
      }
    };

    const applyState = (animate = false) => {
      document.documentElement.dataset.cvMode = currentMode;
      document.documentElement.dataset.cvTab = currentTab;
      if (cvModeBtn) {
        cvModeBtn.setAttribute('aria-pressed', String(currentMode === 'all'));
        cvModeBtn.classList.toggle('is-all', currentMode === 'all');
      }
      cvTabs.forEach((btn) => {
        const active = currentMode === 'tabs' && btn.dataset.cvTarget === currentTab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
        btn.setAttribute('tabindex', active || (currentMode === 'all' && btn.dataset.cvTarget === tabOrder[0]) ? '0' : '-1');
      });
      cvSections.forEach((sec) => {
        const show = currentMode === 'all' || sec.dataset.cvTab === currentTab;
        sec.hidden = !show;
        sec.classList.remove('is-tab-entering');
        if (show && animate && currentMode === 'tabs' && !cvReduceMotion.matches && document.documentElement.dataset.motion !== 'paused') {
          void sec.offsetWidth;
          sec.classList.add('is-tab-entering');
        }
      });
      updatePager();
      window.dispatchEvent(new CustomEvent('cv:statechange', { detail: { mode: currentMode, tab: currentTab } }));
      window.dispatchEvent(new Event('resize'));
    };

    const activateTab = (tabKey, opts = {}) => {
      if (!tabOrder.includes(tabKey)) return;
      const changed = currentMode !== 'tabs' || currentTab !== tabKey;
      currentMode = 'tabs';
      currentTab = tabKey;
      applyState(changed && opts.animate !== false);
      if (opts.scroll) scrollToSwitcher();
    };

    cvTabs.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        activateTab(btn.dataset.cvTarget, { animate: true, scroll: false });
      });
      btn.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') return;
        event.preventDefault();
        let nextIdx = idx;
        if (event.key === 'ArrowRight') nextIdx = (idx + 1) % cvTabs.length;
        else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + cvTabs.length) % cvTabs.length;
        else if (event.key === 'Home') nextIdx = 0;
        else if (event.key === 'End') nextIdx = cvTabs.length - 1;
        cvTabs[nextIdx].focus();
        activateTab(cvTabs[nextIdx].dataset.cvTarget, { animate: true, scroll: false });
      });
    });

    if (cvModeBtn) {
      cvModeBtn.addEventListener('click', () => {
        currentMode = currentMode === 'all' ? 'tabs' : 'all';
        applyState(false);
      });
    }

    if (pagerPrev) {
      pagerPrev.addEventListener('click', () => {
        if (pagerPrev.dataset.cvGo) activateTab(pagerPrev.dataset.cvGo, { animate: true, scroll: true });
      });
    }
    if (pagerNext) {
      pagerNext.addEventListener('click', () => {
        if (pagerNext.dataset.cvGo) activateTab(pagerNext.dataset.cvGo, { animate: true, scroll: true });
      });
    }
    if (pagerTop) {
      pagerTop.addEventListener('click', scrollToSwitcher);
    }

    const resolveTabForHash = (hash) => {
      const id = (hash || '').replace(/^#/, '');
      if (!id) return null;
      if (tabOrder.includes(id)) return id;
      const el = document.getElementById(id);
      if (!el) return null;
      const host = el.closest('[data-cv-tab]');
      return host ? host.dataset.cvTab : null;
    };

    window.__cvSwitchToHash = (hash, opts = {}) => {
      const targetTab = resolveTabForHash(hash);
      if (targetTab && currentMode === 'tabs') {
        activateTab(targetTab, { animate: true, scroll: Boolean(opts.scroll) });
      }
    };

    window.addEventListener('hashchange', () => {
      const targetTab = resolveTabForHash(window.location.hash);
      if (targetTab && currentMode === 'tabs') {
        activateTab(targetTab, { animate: false, scroll: false });
      }
    });

    const initialTab = resolveTabForHash(window.location.hash);
    if (initialTab) currentTab = initialTab;
    applyState(false);
  }

  const revFilterBar = document.querySelector('.reviewer-filter-bar');
  const revTiers = Array.from(document.querySelectorAll('.reviewer-tier'));
  if (revFilterBar && revTiers.length) {
    const revItems = Array.from(document.querySelectorAll('.reviewer-item'));
    const revButtons = Array.from(revFilterBar.querySelectorAll('.reviewer-filter-btn'));
    const matchesRev = (item, filter) => {
      if (filter === 'all') return true;
      if (filter === 'core') return item.dataset.index === 'core';
      if (filter === 'q1') return item.dataset.q1 === 'true';
      if (filter === 'emerging') return item.dataset.index === 'emerging';
      return true;
    };
    revButtons.forEach((btn) => {
      const filter = btn.dataset.filter || 'all';
      const badge = btn.querySelector('.pub-filter-count');
      if (badge) badge.textContent = String(revItems.filter((item) => matchesRev(item, filter)).length);
      btn.addEventListener('click', () => {
        revButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        revTiers.forEach((tier) => {
          const tierItems = Array.from(tier.querySelectorAll('.reviewer-item'));
          let visibleCount = 0;
          tierItems.forEach((item) => {
            const show = matchesRev(item, filter);
            item.hidden = !show;
            if (show) visibleCount += 1;
          });
          tier.hidden = visibleCount === 0;
        });
        window.dispatchEvent(new Event('resize'));
      });
    });
  }
});
