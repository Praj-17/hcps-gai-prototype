import { useEffect, useRef } from 'react';

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function getFocusable(container) {
  return [...container.querySelectorAll(FOCUSABLE)].filter(
    (el) => !el.disabled && el.offsetParent !== null
  );
}

/** Trap Tab focus inside container while active; optional Escape handler. */
export function useFocusTrap(active, containerRef, onEscape) {
  const previousFocus = useRef(null);

  useEffect(() => {
    if (!active || !containerRef.current) return undefined;

    previousFocus.current = document.activeElement;
    const container = containerRef.current;
    const focusables = getFocusable(container);
    focusables[0]?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onEscape?.();
        return;
      }
      if (e.key !== 'Tab') return;

      const nodes = getFocusable(container);
      if (!nodes.length) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocus.current?.focus) {
        previousFocus.current.focus();
      }
    };
  }, [active, containerRef, onEscape]);
}
