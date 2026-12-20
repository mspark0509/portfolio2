const scrollProgress = document.getElementById('scrollProgress');
let scrollTicking = false;

function updateScrollProgress() {
    scrollTicking = false;
    if (!scrollProgress) return;

    const root = document.documentElement;
    const scrollHeight = root.scrollHeight - root.clientHeight;
    const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
    scrollProgress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, progress)) + ')';
}

if (scrollProgress) {
    window.addEventListener(
        'scroll',
        () => {
            if (scrollTicking) return;
            scrollTicking = true;
            requestAnimationFrame(updateScrollProgress);
        },
        { passive: true }
    );
    window.addEventListener('resize', updateScrollProgress);
    window.addEventListener('load', updateScrollProgress);
    updateScrollProgress();
}
