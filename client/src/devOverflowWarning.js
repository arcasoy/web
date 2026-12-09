// Development-only: warn in the console when an element sticks out past the
// viewport's left/right edge. global.css clips horizontal overflow on the page
// so visitors never get sideways scrolling; this makes sure we still notice
// (and fix) the element that caused it.

function clippedByAncestor(el) {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const ox = getComputedStyle(p).overflowX;
    if (ox !== "visible") return true;
  }
  return false;
}

function describe(el) {
  let s = el.tagName.toLowerCase();
  if (el.id) s += `#${el.id}`;
  const cls = typeof el.className === "string" ? el.className.trim() : "";
  if (cls) s += "." + cls.split(/\s+/).slice(0, 2).join(".");
  return s;
}

function check() {
  const vw = document.documentElement.clientWidth;
  const offenders = [];
  for (const el of document.body.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || (r.right <= vw + 1 && r.left >= -1)) continue;
    // Only report the outermost offender, not every child inside it.
    if (offenders.some((o) => o.contains(el))) continue;
    if (clippedByAncestor(el)) continue;
    offenders.push(el);
  }
  offenders.forEach((el) => {
    const r = el.getBoundingClientRect();
    console.warn(
      `[overflow] ${describe(el)} spans ${Math.round(r.left)}..${Math.round(
        r.right
      )}px but the viewport is ${vw}px wide. On phones this would scroll sideways.`,
      el
    );
  });
}

export default function devOverflowWarning() {
  if (process.env.NODE_ENV !== "development") return;
  let t;
  const schedule = () => {
    clearTimeout(t);
    t = setTimeout(check, 1000);
  };
  window.addEventListener("load", schedule);
  window.addEventListener("resize", schedule);
  // Catch route changes and lazy content.
  new MutationObserver(schedule).observe(document.body, {
    childList: true,
    subtree: true,
  });
}
