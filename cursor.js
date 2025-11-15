/* cursor.js - Neon Radar Cursor (auto-init)

   Behaviors:
   - auto-initializes on DOMContentLoaded
   - creates `.custom-cursor` DOM with core, rings, and orbiting dots
   - tracks mouse with `mousemove` and updates position using lerp in RAF
   - delegates pointer events to toggle hover/active states
   - respects `prefers-reduced-motion` and skips initialization on coarse pointers
*/

(function () {
  const interactiveSelector = 'a, button, .btn, .nav-link, input, select, textarea, [role="button"]';
  const ease = 0.12; // lerp smoothing (smaller -> smoother trailing)

  function supportsFinePointer() {
    return window.matchMedia && window.matchMedia('(pointer: fine) and (hover: hover)').matches;
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function createCursorDOM(reducedMotion) {
    const container = document.createElement('div');
    container.className = 'custom-cursor';
    container.setAttribute('aria-hidden', 'true');

    const core = document.createElement('div');
    core.className = 'cursor-core';
    container.appendChild(core);

    const radar = document.createElement('div');
    radar.className = 'cursor-radar';

    // create 3 rings
    const r1 = document.createElement('div'); r1.className = 'cursor-ring r1';
    const r2 = document.createElement('div'); r2.className = 'cursor-ring r2';
    const r3 = document.createElement('div'); r3.className = 'cursor-ring r3';
    radar.appendChild(r1); radar.appendChild(r2); radar.appendChild(r3);

    // orbit container with dots
    const orbit = document.createElement('div'); orbit.className = 'cursor-orbit';
    const d1 = document.createElement('div'); d1.className = 'cursor-dot d1';
    const d2 = document.createElement('div'); d2.className = 'cursor-dot d2';
    const d3 = document.createElement('div'); d3.className = 'cursor-dot d3';
    orbit.appendChild(d1); orbit.appendChild(d2); orbit.appendChild(d3);

    container.appendChild(radar);
    container.appendChild(orbit);

    if (reducedMotion) {
      container.classList.add('reduced-motion');
    }

    document.body.appendChild(container);
    return container;
  }

  function initCustomCursor() {
    try {
      if (document.documentElement.dataset.cursor === 'off') return;
      if (!supportsFinePointer()) return; // skip on coarse pointers (mobile/touch)
      const reduced = prefersReducedMotion();

      const cursor = createCursorDOM(reduced);

      let targetX = window.innerWidth / 2;
      let targetY = window.innerHeight / 2;
      let currentX = targetX;
      let currentY = targetY;
      let rafId = null;

      function onMove(e) {
        targetX = e.clientX;
        targetY = e.clientY;
      }

      function onPointerOver(e) {
        const el = e.target;
        if (el && el.closest && el.closest(interactiveSelector)) {
          cursor.classList.add('cursor--hover');
        }
      }
      function onPointerOut(e) {
        const el = e.target;
        if (el && el.closest && el.closest(interactiveSelector)) {
          cursor.classList.remove('cursor--hover');
        }
      }
      function onPointerDown() {
        cursor.classList.add('cursor--active');
      }
      function onPointerUp() {
        cursor.classList.remove('cursor--active');
      }

      function lerp(a, b, n) {
        return (1 - n) * a + n * b;
      }

      function update() {
        currentX = lerp(currentX, targetX, ease);
        currentY = lerp(currentY, targetY, ease);

        cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

        rafId = requestAnimationFrame(update);
      }

      window.addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('pointerover', onPointerOver, true);
      document.addEventListener('pointerout', onPointerOut, true);
      document.addEventListener('pointerdown', onPointerDown, true);
      document.addEventListener('pointerup', onPointerUp, true);

      rafId = requestAnimationFrame(update);

      function destroy() {
        cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onMove);
        document.removeEventListener('pointerover', onPointerOver, true);
        document.removeEventListener('pointerout', onPointerOut, true);
        document.removeEventListener('pointerdown', onPointerDown, true);
        document.removeEventListener('pointerup', onPointerUp, true);
        if (cursor && cursor.parentNode) cursor.parentNode.removeChild(cursor);
      }

      // expose destroy for debugging
      window.__customCursor = { destroy };

    } catch (err) {
      // fail silently so app logic isn't affected
      console.error('Custom cursor init error:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCustomCursor);
  } else {
    initCustomCursor();
  }
})();
