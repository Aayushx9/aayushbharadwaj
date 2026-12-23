// Living data network: drifting nodes, fine links and occasional signals.
(() => {
  "use strict";
  const canvas = document.querySelector("#data-network");
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reach = 165;
  let width = 0, height = 0, nodes = [], signals = [], last = 0, frame = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(90, Math.round((width * height) / 11000));
    nodes = Array.from({ length: count }, () => {
      const depth = 0.4 + Math.random() * 0.6;
      return { x: Math.random() * width, y: Math.random() * height, depth,
        vx: (Math.random() - 0.5) * 0.22 * depth, vy: (Math.random() - 0.5) * 0.22 * depth };
    });
    signals = [];
    draw(false);
  };

  const draw = (move) => {
    ctx.clearRect(0, 0, width, height);
    const links = [];
    nodes.forEach((node, i) => {
      if (move) {
        node.x = (node.x + node.vx + width) % width;
        node.y = (node.y + node.vy + height) % height;
      }
      for (let j = i + 1; j < nodes.length; j += 1) {
        const other = nodes[j];
        const distance = Math.hypot(node.x - other.x, node.y - other.y);
        if (distance > reach) continue;
        links.push([node, other]);
        ctx.strokeStyle = `rgba(226, 35, 26, ${(1 - distance / reach) * 0.55 * node.depth})`;
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
      ctx.fillStyle = `rgba(255, 74, 64, ${0.85 * node.depth})`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 2.2 * node.depth, 0, Math.PI * 2);
      ctx.fill();
    });
    if (!move) return;
    if (links.length && signals.length < 4 && Math.random() < 0.04) {
      signals.push({ link: links[Math.floor(Math.random() * links.length)], t: 0 });
    }
    signals = signals.filter((signal) => (signal.t += 0.02) < 1);
    signals.forEach(({ link: [a, b], t }) => {
      // Drop a signal's glow if a node has wrapped to the other edge.
      if (Math.hypot(a.x - b.x, a.y - b.y) > reach * 1.3) return;
      const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 9);
      glow.addColorStop(0, "rgba(255, 110, 100, 0.95)");
      glow.addColorStop(1, "rgba(226, 35, 26, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(x - 9, y - 9, 18, 18);
    });
  };

  const tick = (time) => {
    frame = requestAnimationFrame(tick);
    if (time - last < 32) return;
    last = time;
    draw(true);
  };
  const run = () => {
    cancelAnimationFrame(frame);
    if (still.matches) draw(false);
    else frame = requestAnimationFrame(tick);
  };
  // Brighter behind the hero, quieter behind reading sections.
  const fade = () => {
    const t = Math.min(1, window.scrollY / (window.innerHeight * 0.8));
    canvas.style.opacity = String(1 - t * 0.6);
  };
  let pending = 0;
  window.addEventListener("resize", () => { clearTimeout(pending); pending = setTimeout(resize, 200); });
  window.addEventListener("scroll", fade, { passive: true });
  still.addEventListener?.("change", run);
  resize(); fade(); run();
})();
