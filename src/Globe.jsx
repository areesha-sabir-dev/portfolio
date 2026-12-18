// A slowly turning globe made of a web of dots and lines, with signals travelling across it.
// At the top of the page it is a whole globe; with `horizon` only its upper edge shows, like a planet rising.
// It sleeps when off screen and stays still for people who prefer less motion.
import { useEffect, useRef } from "react";

const LIGHT = [-0.46, -0.66, 0.6];
const SHADES = 9;
// from the dark side through violet to the lit side
const STOPS = [[84, 44, 190], [150, 92, 255], [226, 200, 255]];
const shade = (k) => {
  const t = Math.min(0.999, k) * 2;
  const i = Math.floor(t);
  return STOPS[i].map((c, n) => Math.round(c + (STOPS[i + 1][n] - c) * (t - i))).join(",");
};
const COLOURS = Array.from({ length: SHADES }, (_, i) => shade(i / (SHADES - 1)));

/* evenly spread points on a ball, and the pairs that are close enough to join */
function build(count) {
  const points = Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
  const near = (4 * Math.PI * 1.6) / count;
  const joins = [];
  for (let i = 0; i < count; i++)
    for (let j = i + 1; j < count; j++) {
      const [a, b] = [points[i], points[j]];
      if ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 < near) joins.push([i, j]);
    }
  return { points, joins };
}

export default function Globe({ horizon = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { points, joins } = build(horizon ? 1300 : 520);
    const pick = () => points[Math.floor(Math.random() * points.length)];
    const signals = Array.from({ length: horizon ? 26 : 12 }, () => ({ from: pick(), to: pick(), t: Math.random() * 1.4 }));
    let w, h, cx, cy, r, frame;
    let turn = 0.6;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const [sin, cos] = [Math.sin(turn), Math.cos(turn)];
      const [tiltS, tiltC] = horizon ? [Math.sin(0.5), Math.cos(0.5)] : [Math.sin(0.32), Math.cos(0.32)];
      const place = ([x, y, z], lift = 1) => {
        const x1 = x * cos + z * sin;
        const z1 = z * cos - x * sin;
        const y1 = y * tiltC - z1 * tiltS;
        const z2 = y * tiltS + z1 * tiltC;
        return [cx + x1 * r * lift, cy + y1 * r * lift, z2, x1 * LIGHT[0] + y1 * LIGHT[1] + z2 * LIGHT[2]];
      };

      // glow around the edge, then the dark ball itself
      const glow = ctx.createRadialGradient(cx - r * 0.03, cy - r * 0.03, r * 0.97, cx - r * 0.03, cy - r * 0.03, r * (horizon ? 1.17 : 1.28));
      glow.addColorStop(0, "rgba(190,130,255,0.9)");
      glow.addColorStop(0.12, "rgba(138,63,252,0.5)");
      glow.addColorStop(0.42, "rgba(100,34,200,0.2)");
      glow.addColorStop(1, "rgba(80,20,170,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      const ball = ctx.createRadialGradient(cx - r * 0.5, cy - r * 0.7, r * 0.1, cx, cy, r);
      ball.addColorStop(0, "#4a1c9c");
      ball.addColorStop(0.45, "#200b4a");
      ball.addColorStop(1, "#0d0420");
      ctx.fillStyle = ball;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, 7);
      ctx.fill();

      const at = points.map((p) => place(p));
      const shadeOf = (light) => Math.max(0, Math.min(SHADES - 1, Math.round((light * 0.9 + 0.12) * (SHADES - 1))));
      const lines = COLOURS.map(() => new Path2D());
      for (const [i, j] of joins) {
        const [a, b] = [at[i], at[j]];
        if (a[2] < 0.02 || b[2] < 0.02 || Math.min(a[1], b[1]) > h) continue;
        const path = lines[shadeOf((a[3] + b[3]) / 2)];
        path.moveTo(a[0], a[1]);
        path.lineTo(b[0], b[1]);
      }
      lines.forEach((path, k) => {
        ctx.strokeStyle = `rgba(${COLOURS[k]},${0.26 + k * 0.045})`;
        ctx.stroke(path);
      });
      for (const [x, y, z, light] of at) {
        if (z < 0.02 || y > h) continue;
        const k = shadeOf(light);
        ctx.fillStyle = `rgba(${COLOURS[k]},${0.6 + z * 0.4})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.1 + z * 1.3, 0, 7);
        ctx.fill();
      }

      // signals: a bright head with a fading tail, lifted a little off the surface
      ctx.lineCap = "round";
      for (const s of signals) {
        for (let n = 0; n < 14; n++) {
          const path = [0, 1].map((e) => {
            const t = s.t - (n + e) * 0.018;
            if (t < 0 || t > 1) return null;
            const v = s.from.map((c, i) => c + (s.to[i] - c) * t);
            const len = Math.hypot(...v) || 1;
            return place(v.map((c) => c / len), 1 + Math.sin(t * Math.PI) * (horizon ? 0.03 : 0.13));
          });
          if (!path[0] || !path[1] || path[0][2] < 0 || path[1][2] < 0) continue;
          ctx.strokeStyle = `rgba(240,226,255,${0.9 * (1 - n / 14)})`;
          ctx.lineWidth = 2.4 * (1 - n / 16);
          ctx.beginPath();
          ctx.moveTo(path[0][0], path[0][1]);
          ctx.lineTo(path[1][0], path[1][1]);
          ctx.stroke();
        }
      }
      ctx.lineWidth = 1;
    };

    const step = () => {
      turn += horizon ? 0.0009 : 0.0022;
      for (const s of signals) {
        s.t += 0.006;
        if (s.t > 1.4) Object.assign(s, { from: pick(), to: pick(), t: 0 });
      }
      draw();
      frame = requestAnimationFrame(step);
    };
    const size = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      r = horizon ? Math.max(w * 0.62, 460) : Math.min(w, h) * 0.41;
      cx = w / 2;
      cy = horizon ? r + h * 0.3 : h / 2;
      draw();
    };

    const resized = new ResizeObserver(size);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !still) frame = requestAnimationFrame(step);
    });
    size();
    resized.observe(canvas);
    seen.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      seen.disconnect();
    };
  }, [horizon]);
  return <canvas ref={ref} className={horizon ? "globe globe--horizon" : "globe"} aria-hidden="true" />;
}
