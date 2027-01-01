(() => {
  const FRAME_WIDTH = 1280;
  const thumbs = Array.from(document.querySelectorAll(".thumb"));

  if (!thumbs.length) {
    return;
  }

  const fit = (thumb) => {
    const iframe = thumb.querySelector("iframe");
    const width = thumb.clientWidth;

    if (!iframe || !width) {
      return;
    }

    iframe.style.transform = "scale(" + width / FRAME_WIDTH + ")";
  };

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        fit(entry.target);
      }
    });

    for (const thumb of thumbs) {
      fit(thumb);
      observer.observe(thumb);
    }
  } else {
    const fitAll = () => thumbs.forEach(fit);
    fitAll();
    window.addEventListener("resize", fitAll, { passive: true });
  }

  window.addEventListener("load", () => thumbs.forEach(fit), { once: true });
})();
