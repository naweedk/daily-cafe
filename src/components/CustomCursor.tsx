import { useEffect, useRef } from "react";

/**
 * Custom smooth rotated cursor matching SweetTape's pointer mechanics:
 * - Arrow cursor at rest (+7deg tilt)
 * - Tilted hand pointer on interactive elements (-1deg, 1.18x scale)
 * - Squish press feedback (0.86x scale)
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = cursorRef.current;
    if (!el) return;

    document.documentElement.classList.add("has-custom-cursor");

    let x = -100;
    let y = -100;
    let visible = false;
    let hovering = false;
    let pressing = false;

    const updateTransform = () => {
      const scale = pressing ? 0.86 : hovering ? 1.16 : 1;
      const rot = hovering ? -2 : 7;
      el.style.opacity = visible ? "1" : "0";
      el.style.transform = `translate3d(${x - 10}px, ${y - 8}px, 0) rotate(${rot}deg) scale(${scale})`;
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      visible = true;
      updateTransform();
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const interactive = Boolean(
        target?.closest('a[href], button, [role="button"], input, select, textarea, [data-cursor="pointer"]'),
      );
      if (interactive !== hovering) {
        hovering = interactive;
        el.dataset.state = interactive ? "pointer" : "arrow";
        updateTransform();
      }
    };

    const onDown = () => {
      pressing = true;
      updateTransform();
    };
    const onUp = () => {
      pressing = false;
      updateTransform();
    };
    const onLeave = () => {
      visible = false;
      updateTransform();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="custom-cursor opacity-0 transition-transform duration-150 ease-out"
    >
      {/* Crisp white-outlined cream pointer SVG with espresso outline matching indie print style */}
      <svg width="36" height="38" viewBox="0 0 36 38" fill="none">
        <path
          d="M5 4L14 31L18.5 21L29 17.5L5 4Z"
          fill="#FFF6E8"
          stroke="#231109"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
