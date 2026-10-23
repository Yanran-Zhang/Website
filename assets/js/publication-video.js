"use strict";
// Load only visible previews. Reduced-motion and data-saving visitors see the
// linked poster; the complete film always opens with native browser controls.
(() => {
    const videos = [...document.querySelectorAll(".publication-video-preview")];
    if (!videos.length || !("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = navigator.connection;
    const visible = new Set();
    const update = () => videos.forEach(video => {
        if (!visible.has(video) || document.hidden || motion.matches || connection?.saveData) {
            video.pause();
            return;
        }
        if (!video.hasAttribute("src")) video.src = video.dataset.src;
        video.muted = true;
        video.play().catch(() => {});
    });
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
        });
        update();
    }, { threshold: 0.2 });
    videos.forEach(video => observer.observe(video));
    motion.addEventListener("change", update);
    connection?.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
})();
