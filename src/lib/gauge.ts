// The KnewCar budget gauge: a speedometer-style dial with two handles on its arc, for a low and a high value
// (Jacob, 2026-12-16). It only draws and reports a range; what the range means (MSRP, monthly payment) and the
// search itself stay with the page that mounts it. Either handle can be dragged, moved with the arrow keys, or set
// by typing in the two boxes the page supplies. The handles cannot cross. A handle at the very start or end of
// the dial means "no limit" on that side.
export interface GaugeOptions {
  min: number; max: number; step: number;
  /** How a value reads on the dial and in the centre. */
  format: (n: number) => string;
  /** Small line above and below the big range in the centre. */
  title: string; note: string;
  /** Called while a handle moves and when it settles. */
  onChange: (lo: number, hi: number, settled: boolean) => void;
}
export interface Gauge { set(lo: number, hi: number): void; setup(o: GaugeOptions, lo: number, hi: number): void; }

const NS = "http://www.w3.org/2000/svg";
const CX = 160, CY = 150, R = 118, START = 135, SWEEP = 270;        // the dial runs 270 degrees, open at the bottom
const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent?: Element) => {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  parent?.append(n);
  return n;
};
const point = (deg: number, r = R) => { const a = (deg * Math.PI) / 180; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; };
const arc = (from: number, to: number) => {
  const [x1, y1] = point(from), [x2, y2] = point(to);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

export function mountGauge(host: HTMLElement, first: GaugeOptions, lo0: number, hi0: number): Gauge {
  let o = first, lo = lo0, hi = hi0;
  const svg = el("svg", { viewBox: "0 0 320 262", class: "gauge-svg", role: "group" });
  host.replaceChildren(svg);
  const deg = (v: number) => START + ((v - o.min) / (o.max - o.min)) * SWEEP;
  const snap = (v: number) => Math.min(o.max, Math.max(o.min, Math.round(v / o.step) * o.step));
  el("path", { d: arc(START, START + SWEEP), class: "g-track" }, svg);
  const fill = el("path", { class: "g-fill" }, svg);
  const ticks = el("g", { class: "g-ticks" }, svg);
  const labels = el("g", { class: "g-labels" }, svg);
  const title = el("text", { x: CX, y: CY - 34, class: "g-title" }, svg);
  const big = el("text", { x: CX, y: CY + 8, class: "g-big" }, svg);
  const note = el("text", { x: CX, y: CY + 34, class: "g-note" }, svg);
  const handles = ["lo", "hi"].map((which) => {
    const g = el("g", { class: "g-handle", tabindex: 0, role: "slider", "data-which": which }, svg);
    el("circle", { r: 20, class: "g-hit" }, g);
    el("circle", { r: 11, class: "g-knob" }, g);
    el("circle", { r: 5, class: "g-dot" }, g);
    return g;
  });

  function face() {
    ticks.replaceChildren(); labels.replaceChildren();
    for (let i = 0; i <= 50; i++) {
      const d = START + (i / 50) * SWEEP, major = i % 10 === 0, mid = i % 5 === 0;
      const [x1, y1] = point(d, R - 16), [x2, y2] = point(d, R - (major ? 34 : mid ? 28 : 23));
      el("line", { x1, y1, x2, y2, class: major ? "major" : mid ? "mid" : "", "data-d": d }, ticks);
    }
    for (let i = 0; i <= 5; i++) {
      const v = o.min + ((o.max - o.min) * i) / 5, [x, y] = point(START + (i / 5) * SWEEP, R + 24);
      el("text", { x, y: y + 4 }, labels).textContent = o.format(v) + (i === 5 ? "+" : "");
    }
    title.textContent = o.title; note.textContent = o.note;
  }
  function draw() {
    fill.setAttribute("d", arc(deg(lo), Math.max(deg(hi), deg(lo) + 0.01)));
    ticks.querySelectorAll("line").forEach((l) => { const d = Number(l.getAttribute("data-d")); l.classList.toggle("lit", d >= deg(lo) - 0.01 && d <= deg(hi) + 0.01); });
    const open = lo <= o.min && hi >= o.max;
    big.textContent = open ? "Any" : `${lo <= o.min ? "Up to " : o.format(lo)}${lo <= o.min ? "" : hi >= o.max ? "+" : " – "}${hi >= o.max ? "" : o.format(hi)}`;
    big.classList.toggle("long", (big.textContent ?? "").length > 13);
    [lo, hi].forEach((v, i) => {
      const [x, y] = point(deg(v));
      handles[i].setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
      handles[i].setAttribute("aria-valuemin", String(i ? lo : o.min)); handles[i].setAttribute("aria-valuemax", String(i ? o.max : hi));
      handles[i].setAttribute("aria-valuenow", String(v)); handles[i].setAttribute("aria-valuetext", o.format(v));
      handles[i].setAttribute("aria-label", `${i ? "Highest" : "Lowest"} ${o.title.toLowerCase()}`);
    });
  }
  function move(which: number, v: number, settled: boolean) {
    v = snap(v);
    if (which === 0) lo = Math.min(v, hi); else hi = Math.max(v, lo);
    draw(); o.onChange(lo, hi, settled);
  }
  // Where on the dial a pointer is: the angle from the centre, turned into a value. The gap at the bottom of the
  // dial belongs to whichever end is nearer.
  function valueAt(e: PointerEvent) {
    const r = svg.getBoundingClientRect(), s = 320 / r.width;
    let a = (Math.atan2((e.clientY - r.top) * s - CY, (e.clientX - r.left) * s - CX) * 180) / Math.PI;
    if (a < START - 45) a += 360;
    return o.min + (Math.min(SWEEP, Math.max(0, a - START)) / SWEEP) * (o.max - o.min);
  }
  let dragging = -1;
  svg.addEventListener("pointerdown", (e) => {
    const v = valueAt(e), t = (e.target as Element).closest<SVGGElement>(".g-handle");
    dragging = t ? Number(t.dataset.which === "hi") : Math.abs(v - lo) <= Math.abs(v - hi) ? 0 : 1;
    if (lo === hi && !t) dragging = v > hi ? 1 : 0;
    svg.setPointerCapture(e.pointerId); handles[dragging].focus({ preventScroll: true }); move(dragging, v, false); e.preventDefault();
  });
  svg.addEventListener("pointermove", (e) => { if (dragging >= 0) move(dragging, valueAt(e), false); });
  const end = () => { if (dragging >= 0) { const d = dragging; dragging = -1; move(d, d ? hi : lo, true); } };
  svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
  handles.forEach((h, i) => h.addEventListener("keydown", (e) => {
    const big5 = o.step * 5, cur = i ? hi : lo;
    const to = e.key === "ArrowRight" || e.key === "ArrowUp" ? cur + o.step : e.key === "ArrowLeft" || e.key === "ArrowDown" ? cur - o.step
      : e.key === "PageUp" ? cur + big5 : e.key === "PageDown" ? cur - big5 : e.key === "Home" ? (i ? lo : o.min) : e.key === "End" ? (i ? o.max : hi) : null;
    if (to !== null) { e.preventDefault(); move(i, to, true); }
  }));
  face(); draw();
  return {
    set(l, h) { lo = snap(Math.min(l, h)); hi = snap(Math.max(l, h)); draw(); },
    setup(next, l, h) { o = next; lo = snap(Math.min(l, h)); hi = snap(Math.max(l, h)); face(); draw(); },
  };
}
