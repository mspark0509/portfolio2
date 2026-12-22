// 팀 프로젝트와 모바일 개인 프로젝트 슬라이드
(function () {
    function initCarousel(prefix, mobileOnly = false) {
        const viewport = document.getElementById(prefix + '-slider');
        const track = document.getElementById(prefix + '-track');
        const prev = document.getElementById(prefix + '-prev');
        const next = document.getElementById(prefix + '-next');
        const position = document.getElementById(prefix + '-position');

        if (!viewport || !track || !prev || !next || !position) return;

        const cards = Array.from(track.children);
        if (!cards.length) return;

        const mobile = matchMedia('(max-width: 767.98px)');
        const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

        let index = 0;
        let timer = 0;
        let frame = 0;
        let moving = false;

        function visibleCount() {
            return mobile.matches ? 1 : 2;
        }

        function isEnabled() {
            return !mobileOnly || mobile.matches;
        }

        function lastIndex() {
            return Math.max(0, cards.length - visibleCount());
        }

        function cardOffset(i) {
            return cards[i].offsetLeft - cards[0].offsetLeft;
        }

        function updateButtons() {
            index = Math.min(index, lastIndex());
            prev.disabled = index === 0;
            next.disabled = index === lastIndex();

            const start = String(index + 1).padStart(2, '0');
            const end = String(Math.min(index + visibleCount(), cards.length)).padStart(2, '0');
            const total = String(cards.length).padStart(2, '0');

            position.textContent = (visibleCount() === 1 ? start : start + '–' + end) + ' / ' + total;
        }

        function findNearest() {
            let nearest = 0;

            for (let i = 0; i <= lastIndex(); i++) {
                const distance = Math.abs(cardOffset(i) - viewport.scrollLeft);
                const nearestDistance = Math.abs(cardOffset(nearest) - viewport.scrollLeft);

                if (distance < nearestDistance) nearest = i;
            }

            index = nearest;
            updateButtons();
        }

        function stopSlide() {
            clearTimeout(timer);
            cancelAnimationFrame(frame);
            frame = 0;
            moving = false;
            viewport.classList.remove('is-sliding');
        }

        function moveTo(i, smooth = true) {
            stopSlide();

            if (!isEnabled()) {
                index = 0;
                viewport.scrollLeft = 0;
                updateButtons();
                return;
            }

            index = Math.max(0, Math.min(i, lastIndex()));
            updateButtons();

            const start = viewport.scrollLeft;
            const end = cardOffset(index);

            if (!smooth || reducedMotion.matches || Math.abs(end - start) < 1) {
                viewport.scrollLeft = end;
                return;
            }

            moving = true;
            viewport.classList.add('is-sliding');
            const startTime = performance.now();
            const duration = 420;

            function animate(now) {
                const progress = Math.min(1, Math.max(0, (now - startTime) / duration));
                const ease = 1 - Math.pow(1 - progress, 3);

                viewport.scrollLeft = start + (end - start) * ease;

                if (progress < 1) {
                    frame = requestAnimationFrame(animate);
                } else {
                    viewport.scrollLeft = end;
                    moving = false;
                    frame = 0;
                    viewport.classList.remove('is-sliding');
                    updateButtons();
                }
            }

            frame = requestAnimationFrame(animate);
        }

        function syncMode() {
            viewport.tabIndex = isEnabled() ? 0 : -1;

            if (mobileOnly) {
                if (isEnabled()) {
                    viewport.setAttribute('aria-roledescription', '캐러셀');
                } else {
                    viewport.removeAttribute('aria-roledescription');
                }
            }

            moveTo(index, false);
        }

        prev.addEventListener('click', () => moveTo(index - 1));
        next.addEventListener('click', () => moveTo(index + 1));

        viewport.addEventListener('scroll', () => {
            if (moving) return;

            clearTimeout(timer);
            timer = setTimeout(findNearest, 100);
        }, { passive: true });

        viewport.addEventListener('pointerdown', () => {
            if (moving) {
                stopSlide();
                findNearest();
            }
        }, { passive: true });

        viewport.addEventListener('wheel', (event) => {
            if (moving && Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
                stopSlide();
                findNearest();
            }
        }, { passive: true });

        viewport.addEventListener('keydown', (event) => {
            if (event.target !== viewport || !isEnabled()) return;

            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                moveTo(index + (event.key === 'ArrowRight' ? 1 : -1));
            }
        });

        mobile.addEventListener('change', syncMode);
        new ResizeObserver(() => moveTo(index, false)).observe(viewport);
        syncMode();
    }

    initCarousel('team');
    initCarousel('personal', true);
})();
