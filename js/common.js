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

// Design QA overlay, disabled by default. Example: index.html?grid=1
if (new URLSearchParams(location.search).get('grid') === '1') {
    document.documentElement.classList.add('show-layout-grid');
}

// Back to top (all pages)
const topButton = document.createElement('button');
topButton.type = 'button';
topButton.className = 'top-button';
topButton.setAttribute('aria-label', 'Back to top');
topButton.innerHTML = '<span aria-hidden="true">&#8593;</span><span>TOP</span>';
topButton.hidden = true;
document.body.appendChild(topButton);

function updateTopButton() {
    topButton.hidden = window.scrollY < 160;
}

topButton.addEventListener('click', () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
});
window.addEventListener('scroll', updateTopButton, { passive: true });
window.addEventListener('pageshow', updateTopButton);
updateTopButton();
