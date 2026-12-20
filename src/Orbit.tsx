import { useEffect, useRef } from "react";

// Project a tilted ring of dust around the artwork. The pointer changes the
// viewing angle without making the text or navigation follow the cursor.
export function Orbit() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0, active = true, tilt = 0, bank = 0, x = 0, y = 0;
    function aim(e: PointerEvent) {
      x = e.clientX / innerWidth - 0.5;
      y = e.clientY / innerHeight - 0.5;
    }
    const draw = (time: number) => {
      const side = canvas.clientWidth;
      const res = Math.min(1600, Math.round(side * devicePixelRatio));
      if (canvas.width !== res) canvas.width = canvas.height = res;
      const t = motion.matches ? time / 1000 : 0;
      tilt += (y - tilt) * 0.04;
      bank += (x - bank) * 0.04;
      ctx.setTransform(res / 1000, 0, 0, res / 1000, res / 2, res / 2);
      ctx.clearRect(-500, -500, 1000, 1000);
      ctx.rotate(-0.4 + bank * 0.34);
      const lean = 0.61 + tilt * 0.38 + Math.sin(t * 0.4) * 0.04;
      for (let i = 0; i < 3; i++) {
        const radius = 420 + i * 32;
        ctx.strokeStyle = i === 0 ? "rgba(118,186,255,.52)" : "rgba(200,224,255,.24)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, radius, radius * lean, 0, 0, 2 * Math.PI);
        ctx.stroke();
      }
      for (let i = 0; i < 580; i++) {
        const a = i * 2.39996 + t * (0.08 + (i % 9) * 0.008);
        const r = 452 + 39 * Math.sin(i * 82);
        const depth = (1 + Math.sin(a)) / 2;
        const size = 0.8 + 2.6 * depth;
        ctx.fillStyle = "rgba(160,205,255," + (0.19 + depth * 0.61) + ")";
        ctx.fillRect(r * Math.cos(a), r * Math.sin(a) * lean + 13 * Math.sin(i * 37), size, size);
      }
      ctx.shadowColor = "lightskyblue";
      ctx.shadowBlur = res / 42;
      ctx.fillStyle = "aliceblue";
      for (let i = 0; i < 2; i++) {
        const a = i * Math.PI + t * 0.27;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 420, Math.sin(a) * lean * 420, 5, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (active && motion.matches) frame = requestAnimationFrame(draw);
    };
    function refresh() {
      cancelAnimationFrame(frame);
      if (active) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    window.addEventListener("pointermove", aim);
    motion.addEventListener("change", refresh);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", aim);
      motion.removeEventListener("change", refresh);
    };
  }, []);
  return <canvas className="orbitDust" ref={ref} aria-hidden="true" />;
}
