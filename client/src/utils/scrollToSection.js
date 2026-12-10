// Smooth-scroll to an element by id, landing just below the sticky navbar.
//
// Navbar publishes its live height as the CSS variable --nav-height; we
// subtract it here, so nothing hardcodes a height. (Not done with CSS
// scroll-padding-top: that makes focusing anything inside the sticky navbar,
// like the hamburger toggle, scroll the page.)
//
// Pass null to scroll to the top of the page. With { align: "center" } the
// target is centered in the area below the navbar instead.

const USER_SCROLL_EVENTS = ["wheel", "touchstart", "keydown"];

function navHeight() {
  const v = getComputedStyle(document.documentElement).getPropertyValue(
    "--nav-height"
  );
  return parseFloat(v) || 0;
}

// Run `cb` once the smooth scroll finishes (or after a fallback timeout),
// unless the user starts scrolling themselves first.
function afterScrollSettles(cb) {
  let finished = false;
  const cleanup = () => {
    finished = true;
    clearTimeout(timer);
    window.removeEventListener("scrollend", done);
    USER_SCROLL_EVENTS.forEach((e) => window.removeEventListener(e, cancel));
  };
  const done = () => {
    if (finished) return;
    cleanup();
    cb();
  };
  const cancel = () => !finished && cleanup();
  const timer = setTimeout(done, 1500);
  window.addEventListener("scrollend", done, { once: true });
  USER_SCROLL_EVENTS.forEach((e) =>
    window.addEventListener(e, cancel, { once: true, passive: true })
  );
}

// Where the element's top should sit in the viewport once scrolled.
function desiredTop(el, align) {
  if (align !== "center") return navHeight();
  const free = window.innerHeight - navHeight();
  return navHeight() + Math.max(0, (free - el.offsetHeight) / 2);
}

function targetTop(el, align) {
  return el.getBoundingClientRect().top + window.scrollY - desiredTop(el, align);
}

function scrollNow(el, align) {
  if (!el) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.scrollTo({ top: targetTop(el, align), behavior: "smooth" });

  // Images or banners above the target can load and resize mid-scroll,
  // which moves the target. Once the scroll settles, snap to the exact spot.
  afterScrollSettles(() => {
    const offBy = el.getBoundingClientRect().top - desiredTop(el, align);
    const atPageBottom =
      Math.ceil(window.scrollY + window.innerHeight) >=
      document.documentElement.scrollHeight;
    // A section near the bottom of the page can't reach the top; that's fine.
    if (Math.abs(offBy) > 2 && !(offBy > 0 && atPageBottom)) {
      window.scrollTo({ top: targetTop(el, align), behavior: "instant" });
    }
  });
}

export default function scrollToSection(
  sectionId,
  { timeout = 3000, align } = {}
) {
  const start = performance.now();
  const attempt = () => {
    if (!sectionId) return scrollNow(null);
    const el = document.getElementById(sectionId);
    if (el) return scrollNow(el, align);
    // The section may not exist yet (e.g. we just navigated to the home page).
    if (performance.now() - start < timeout) requestAnimationFrame(attempt);
  };
  // Wait two frames so layout changes (closing the mobile menu, a route
  // change) have rendered and --nav-height is current.
  requestAnimationFrame(() => requestAnimationFrame(attempt));
}
