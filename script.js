const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const canvas = document.querySelector("#materialMap");
const ctx = canvas?.getContext("2d");

if (canvas && ctx) {
  const palette = ["#2f5963", "#758c74", "#b66b4f", "#202421"];
  let points = [];
  let width = 0;
  let height = 0;
  let raf = 0;

  const createPoints = () => {
    const count = Math.max(36, Math.min(92, Math.floor((width * height) / 18000)));
    points = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      r: 2 + Math.random() * 4,
      color: palette[index % palette.length],
    }));
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    createPoints();
  };

  const drawHexTrace = (x, y, radius, color) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const angle = Math.PI / 6 + (Math.PI * 2 * i) / 6;
      const px = x + Math.cos(angle) * radius;
      const py = y + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.11;
    ctx.stroke();
  };

  const tick = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#f6f2ea";
    ctx.fillRect(0, 0, width, height);

    for (let x = -40; x < width + 60; x += 92) {
      for (let y = -40; y < height + 60; y += 80) {
        drawHexTrace(x, y, 28, "#202421");
      }
    }

    points.forEach((point, index) => {
      point.x += point.vx;
      point.y += point.vy;

      if (point.x < -20) point.x = width + 20;
      if (point.x > width + 20) point.x = -20;
      if (point.y < -20) point.y = height + 20;
      if (point.y > height + 20) point.y = -20;

      for (let j = index + 1; j < points.length; j += 1) {
        const other = points[j];
        const dx = point.x - other.x;
        const dy = point.y - other.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 155) {
          ctx.globalAlpha = (1 - dist / 155) * 0.24;
          ctx.strokeStyle = point.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(point.x, point.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 0.86;
      ctx.fillStyle = point.color;
      ctx.beginPath();
      ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.14;
      ctx.beginPath();
      ctx.arc(point.x, point.y, point.r * 4.6, 0, Math.PI * 2);
      ctx.fill();
    });

    raf = window.requestAnimationFrame(tick);
  };

  resize();

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    tick();
  } else {
    tick();
    window.cancelAnimationFrame(raf);
  }

  window.addEventListener("resize", resize, { passive: true });
}
