// 행성 메뉴와 섹션 이동
// 행성: 목성(메인), 토성(프로젝트), 천왕성(자소서), 수성(문의)
// - 지금 보고 있는 페이지의 행성은 왼쪽 위 모서리에서 불이 켜진 채로, 나머지는 어둡게 다른 모서리에 걸쳐 있습니다.
// - 클릭하면 행성이 화면 주위를 한 바퀴 돌며 다가와 화면 전체로 확대된 뒤 페이지가 넘어갑니다.
// - 도착한 페이지에서는 확대된 행성이 왼쪽 위 모서리로 물러나며 본문이 나타납니다.
(function () {
    const IMG_DIR = './images/planets/';
    // 행성 크기: 메인 > 프로젝트 소개 > 자소서 > 문의 순서로 점점 작아집니다 (크기는 planets.css의 --d)
    const MENU = [
        {
            key: 'main',
            cls: 'planet--jupiter',
            label: '01. 메인',
            href: 'index.html',
            img: 'jupiter',
            nat: 1600,
            ar: 1,
            disc: 0.875
        },
        {
            key: 'projects',
            cls: 'planet--saturn',
            label: '02. 프로젝트 소개',
            href: 'projects.html',
            img: 'saturn',
            nat: 2400,
            ar: 2.0339,
            disc: 0.4167
        },
        {
            key: 'resume',
            cls: 'planet--uranus',
            label: '03. 소감 & 자소서',
            href: 'resume.html',
            img: 'uranus',
            nat: 1600,
            ar: 1,
            disc: 0.875
        },
        {
            key: 'contact',
            cls: 'planet--mercury',
            label: '04. 문의하기',
            href: 'contact.html',
            img: 'mercury',
            nat: 1600,
            ar: 1,
            disc: 0.875
        }
    ];
    const BY_KEY = Object.fromEntries(MENU.map((m) => [m.key, m]));

    const LIT_FILTER = 'brightness(1.08) saturate(1.06)';
    const DIM_FILTER = 'brightness(.34) saturate(.7) contrast(1.05)';

    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const current =
        file === 'projects.html'
            ? 'projects'
            : file === 'resume.html'
                ? 'resume'
                : file === 'contact.html'
                    ? 'contact'
                    : 'main';

    let travelling = false;
    const planetEls = {};
    // 메뉴에 포인터가 올라오거나 키보드 포커스가 들어오면 전환용 원본 이미지를 미리 요청합니다.
    // 실제 전환 시점의 이미지 다운로드 대기를 줄이되, 모든 대형 이미지를 처음부터 동시에 받지는 않습니다.
    const planetImagePreloads = new Map();
    function preloadPlanetImage(item) {
        if (planetImagePreloads.has(item.key)) return planetImagePreloads.get(item.key);
        const image = new Image();
        image.decoding = 'async';
        image.src = IMG_DIR + item.img + '.webp';
        planetImagePreloads.set(item.key, image);
        return image;
    }

    function span(cls) {
        const s = document.createElement('span');
        s.className = cls;
        return s;
    }

    /* ---------- 모서리 자리 배정: 현재 페이지 = 왼쪽 위, 나머지는 시계 방향 ---------- */
    function assignSlots() {
        const positions = ['tl', 'tr', 'br', 'bl'];
        const slots = {};
        const activeIndex = MENU.findIndex((m) => m.key === current);
        positions.forEach((slot, i) => {
            slots[MENU[(activeIndex + i) % MENU.length].key] = slot;
        });
        return slots;
    }

    /* ---------- 행성 메뉴 ---------- */
    function buildPlanets() {
        if (document.getElementById('planetNav')) return;
        const slots = assignSlots();
        const arriving = root.classList.contains('planet-arriving');

        const nav = document.createElement('nav');
        nav.id = 'planetNav';
        nav.className = 'planet-nav';
        nav.setAttribute('aria-label', '주 메뉴');

        MENU.forEach((item) => {
            const el = document.createElement(item.href ? 'a' : 'button');
            el.className = 'planet ' + item.cls;
            el.dataset.key = item.key;
            el.dataset.slot = slots[item.key];
            el.setAttribute('aria-label', item.label);

            if (item.href) {
                el.href = item.href;
                if (item.key === current) {
                    el.classList.add('is-active');
                    el.setAttribute('aria-current', 'page');
                    if (arriving) el.classList.add('is-arriving');
                }
            } else {
                el.type = 'button';
            }

            el.appendChild(span('planet-glow'));

            const img = document.createElement('img');
            img.className = 'planet-img';
            img.src = IMG_DIR + item.img + '-n.webp';
            img.alt = '';
            img.decoding = 'async';
            img.draggable = false;
            el.appendChild(img);

            // 행성 아래 메뉴 이름 (평소엔 꺼진 상태, 호버/선택 시 불이 켜짐)
            const lab = span('planet-label');
            // Main orbit keeps its original labels. Fixed navigation uses number + intact title.
            if (current !== 'main') {
                const split = item.label.indexOf(' ');
                const number = span('planet-menu-number');
                number.textContent = item.label.slice(0, split);
                const name = span('planet-menu-name');
                name.textContent = item.label.slice(split + 1);
                lab.append(number, name);
            } else lab.textContent = item.label;
            el.appendChild(lab);

            el.addEventListener('click', (e) => onPlanetClick(e, item, el));
            el.addEventListener('pointerenter', () => preloadPlanetImage(item), { passive: true });
            el.addEventListener('focus', () => preloadPlanetImage(item), { passive: true });

            planetEls[item.key] = el;
            nav.appendChild(el);
        });

        document.body.appendChild(nav);
    }

    /* ---------- 오버레이 만들기 ---------- */
    // 오버레이 이미지는 "화면을 덮는 최종 크기"로 만들어 두고 transform만 바꿉니다.
    function makeFly(item) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const diag = Math.hypot(vw, vh);
        const coverW = (diag * 1.08) / item.disc; // 화면을 덮는 데 필요한 가로 크기
        // 이미지를 원본 해상도보다 크게 깔면 GPU 메모리만 늘고 화질은 그대로라서, 원본 크기까지만 깔고 나머지는 확대(scale)로 채웁니다.
        const budget = (1600 * Math.sqrt(item.ar)) / Math.min(2, window.devicePixelRatio || 1);
        const W = Math.min(coverW, item.nat, budget);
        const F = coverW / W; // 최종 확대 배율 (1 이상)
        const H = W / item.ar;

        const fly = document.createElement('div');
        fly.className = 'planet-fly';
        fly.setAttribute('aria-hidden', 'true');

        // 밝은 행성 위에 어두운 행성을 한 장 더 겹치고, 그 투명도만 바꿔 "어두움 → 밝음"을 표현합니다.
        // (프레임마다 CSS filter를 바꾸면 큰 이미지를 매번 다시 그려서 렉이 걸립니다.)
        const img = document.createElement('div'); // 이동/확대는 이 래퍼에만 적용
        img.className = 'fly-wrap';
        img.style.width = W + 'px';
        img.style.height = H + 'px';
        img.style.marginLeft = -W / 2 + 'px';
        img.style.marginTop = -H / 2 + 'px';
        // 메뉴 hover/focus로 준비한 이미지를 전환에도 재사용해 중복 이미지 디코딩을 줄입니다.
        const lit = planetImagePreloads.get(item.key) || new Image();
        lit.className = 'fly-img';
        lit.alt = '';
        lit.draggable = false;
        if (!lit.src) lit.src = IMG_DIR + item.img + '.webp';
        if (!planetImagePreloads.has(item.key)) planetImagePreloads.set(item.key, lit);
        const dark = document.createElement('img');
        dark.className = 'fly-img fly-img--dark';
        dark.alt = '';
        dark.draggable = false;
        dark.src = lit.src;
        img.appendChild(lit);
        img.appendChild(dark);
        img._ready = lit;
        fly._dark = dark;
        fly.appendChild(img);
        fly._F = F;
        img.style.transform = `scale(${F})`;
        // 행성까지 포함해 화면 전체를 덮는 어둠 막
        const dim = document.createElement('div');
        dim.style.cssText = 'position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;';
        fly.appendChild(dim);
        fly._dim = dim;
        document.body.appendChild(fly);
        return { fly, img, W, H, vw, vh };
    }

    function whenReady(el, timeoutMs = 650) {
        const img = el._ready || el;
        if (img.complete) return Promise.resolve(Boolean(img.naturalWidth));
        return new Promise((resolve) => {
            let settled = false;
            const finish = (loaded) => {
                if (settled) return;
                settled = true;
                window.clearTimeout(timer);
                img.removeEventListener('load', onLoad);
                img.removeEventListener('error', onError);
                resolve(loaded);
            };
            const onLoad = () => finish(Boolean(img.naturalWidth));
            const onError = () => finish(false);
            const timer = window.setTimeout(() => finish(false), timeoutMs);
            img.addEventListener('load', onLoad, { once: true });
            img.addEventListener('error', onError, { once: true });
        });
    }

    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    /* ---------- 화면 주위를 한 바퀴 돌며 다가오기 ---------- */
    const DARK = 0.82; // 행성이 다가오며 화면이 어두워지는 정도
    function orbit(fly, img, W, start, vw, vh, duration) {
        return new Promise((resolve) => {
            const s0 = start.width / W;
            const dx0 = start.left + start.width / 2 - vw / 2;
            const dy0 = start.top + start.height / 2 - vh / 2;
            const r0 = Math.hypot(dx0, dy0) || 1;
            const a0 = Math.atan2(dy0, dx0);
            const t0 = performance.now();

            function frame(now) {
                const p = clamp01((now - t0) / duration);
                // 한 바퀴 돌면서(끝으로 갈수록 천천히) 서서히 안쪽으로 모이고, 중반부터 부드럽게 커지다가 눈앞까지 다가옵니다.
                const sm = (v) => v * v * (3 - 2 * v);
                const angle = a0 + Math.PI * 2 * easeInOut(clamp01(p / 0.82));
                const radius = r0 * (1 - sm(clamp01((p - 0.12) / 0.88)));
                const z = sm(clamp01((p - 0.3) / 0.7));
                const scale = s0 * Math.pow(fly._F / s0, Math.pow(z, 1.5));
                const lit = sm(clamp01((p - 0.15) / 0.7)); // 다가오며 밝아짐
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                img.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
                fly._dark.style.opacity = (1 - lit).toFixed(3);
                // 어둠: 행성이 눈앞에 왔을 때만 짧게 (마지막 18%)
                const near = sm(clamp01((p - 0.82) / 0.18));
                fly._dim.style.opacity = (DARK * near).toFixed(3);
                if (near > 0.6) root.classList.add('planet-cover');
                if (p < 1) requestAnimationFrame(frame);
                else resolve();
            }
            img.style.transform = `translate3d(${dx0}px, ${dy0}px, 0) scale(${s0})`;
            requestAnimationFrame(frame);
        });
    }

    /* ---------- 화면을 덮은 행성이 모서리 자리로 물러나 앉기 ---------- */
    function settle(fly, img, W, el, lit) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const r = el.getBoundingClientRect();
        const s1 = r.width / W;
        const dx = r.left + r.width / 2 - vw / 2;
        const dy = r.top + r.height / 2 - vh / 2;

        const a = img.animate(
            [
                { transform: `translate3d(0px, 0px, 0) scale(${fly._F})` },
                { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${s1})` }
            ],
            { duration: 1250, easing: 'cubic-bezier(.5,0,.15,1)', fill: 'forwards' }
        );
        // 멀어지며 현재 페이지 행성은 밝게, 나머지는 어둡게 자리 잡습니다.
        setTimeout(() => root.classList.remove('planet-cover'), 180); // 화면이 밝아지기 시작하면 별 그리기 재개
        fly._dark.style.opacity = '0';
        fly._dark.animate([{ opacity: 0 }, { opacity: lit ? 0 : 1 }], {
            duration: 1250,
            easing: 'ease-in',
            fill: 'forwards'
        });

        // 행성이 멀어지는 동안 화면이 다시 밝아집니다.
        fly._dim.animate([{ opacity: DARK }, { opacity: 0 }], {
            duration: 420,
            easing: 'cubic-bezier(.1,.7,.3,1)',
            fill: 'forwards'
        });

        return a.finished
            .catch(() => { })
            .then(() => {
                el.classList.remove('is-arriving', 'is-flying');
                return new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
            })
            .then(() => {
                const fade = fly.animate([{ opacity: 1 }, { opacity: 0 }], {
                    duration: 180,
                    fill: 'forwards'
                });
                return fade.finished.catch(() => { });
            })
            .then(() => fly.remove());
    }

    /* ---------- 클릭 ---------- */
    async function onPlanetClick(e, item, el) {
        // 새 탭/창 열기 같은 기본 동작은 그대로 둡니다.
        if (item.href && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0)) return;
        e.preventDefault();
        if (travelling) return;

        // 지금 보고 있는 페이지의 행성: 맨 위로만 올려 줍니다.
        if (item.href && item.key === current) {
            window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
            return;
        }

        if (reduce.matches || current !== 'main') {
            if (item.href) {
                location.href = item.href;
            }

            return;
        }

        travelling = true;
        const start = el.querySelector('.planet-img').getBoundingClientRect();
        const { fly, img, W, vw, vh } = makeFly(item);
        await whenReady(img, 600);

        el.classList.add('is-flying');
        root.classList.add('planet-travel');

        await orbit(fly, img, W, start, vw, vh, 2500);

        if (item.href) {
            try {
                sessionStorage.setItem('planetArrive', item.key);
            } catch (_) { }
            location.href = item.href;
            // 이동이 오래 걸려도 화면은 행성으로 가득 찬 채 유지됩니다.
        }
    }

    function reset() {
        travelling = false;
        root.classList.remove('planet-travel', 'planet-arriving', 'planet-reveal', 'planet-cover');
        document
            .querySelectorAll('.planet.is-flying, .planet.is-arriving')
            .forEach((p) => p.classList.remove('is-flying', 'is-arriving'));
        document.querySelectorAll('.planet-fly').forEach((f) => f.remove());
        scheduleOrbitFrame();
    }

    async function playArrival() {
        let key = null;
        try {
            key = sessionStorage.getItem('planetArrive');
            sessionStorage.removeItem('planetArrive');
        } catch (_) { }
        const item = key && BY_KEY[key];
        const el = item && planetEls[item.key];
        if (!item || !el || reduce.matches) {
            orbitFrozen = false;
            root.classList.remove('planet-arriving');
            if (el) el.classList.remove('is-arriving');
            scheduleOrbitFrame();
            return;
        }
        root.classList.add('planet-cover');
        const { fly, img, W } = makeFly(item);
        fly._dim.style.opacity = DARK;
        await whenReady(img, 650);
        // 외부 미리보기와 폰트를 기다리지 않고 행성이 준비되면 바로 전환합니다.
        await new Promise((resolve) => requestAnimationFrame(resolve));
        // 본문이 행성 뒤에서 천천히 나타나도록
        root.classList.add('planet-reveal');
        root.classList.remove('planet-arriving');
        await settle(fly, img, W, el, item.key === current);
        orbitFrozen = false;
        root.classList.remove('planet-reveal');
        scheduleOrbitFrame();
    }

    // 뒤로가기(bfcache)로 돌아왔을 때 전환 상태를 깨끗이 되돌립니다.
    window.addEventListener('pageshow', (e) => {
        if (e.persisted) reset();
    });

    /* ---------- 별 섹션 네비 ---------- */
    let observer = null;
    let sections = [];
    let stars = [];
    let rebuildQueued = false;

    function visibleSections() {
        return Array.from(
            document.querySelectorAll('#main .page-section, #main .project-detail-spacer')
        ).filter((el) => el.offsetParent !== null);
    }

    function setActive(index) {
        stars.forEach((star, i) => {
            const on = i === index;
            star.classList.toggle('is-active', on);
            if (on) star.setAttribute('aria-current', 'true');
            else star.removeAttribute('aria-current');
        });
    }

    // Section positions are measured from the real viewport and actual content.
    // Native CSS snapping stays disabled: there must be only one scroll owner.
    let jumpFrame = 0;
    let previousWheel = -Infinity;
    let previousDirection = 0;
    const viewportHeight = () => document.documentElement.clientHeight || window.innerHeight;
    const pageMaxScroll = () => Math.max(0, document.documentElement.scrollHeight - viewportHeight());
    function stopJump() {
        cancelAnimationFrame(jumpFrame);
        jumpFrame = 0;
    }
    for (const type of ['touchstart', 'pointerdown', 'keydown', 'resize', 'pagehide']) {
        window.addEventListener(type, stopJump, { passive: true });
    }

    function sectionContentBounds(section) {
        const visible = Array.from(section.children).filter(el => el.getClientRects().length);
        const rect = section.getBoundingClientRect();
        if (!visible.length) return { top: rect.top, bottom: rect.bottom };
        const boxes = visible.map(el => el.getBoundingClientRect());
        return {
            top: Math.min(...boxes.map(r => r.top)),
            bottom: Math.max(...boxes.map(r => r.bottom))
        };
    }

    // Return only meaningful stops. Decorative blank padding must never require
    // one extra wheel gesture. Truly taller content still has accessible stops.
    function buildWheelStops(metrics, viewport, maximum) {
        const stops = [0];
        for (const { top, contentBottom } of metrics) {
            const start = Math.max(0, Math.min(maximum, Math.round(top)));
            stops.push(start);
            const needed = Math.max(0, Math.round(contentBottom + 16 - viewport - start));
            if (needed > 16 && contentBottom > top + viewport + 2) {
                const count = Math.ceil(needed / (viewport * 0.80));
                for (let i = 1; i <= count; i++) stops.push(Math.min(maximum, Math.round(start + needed * i / count)));
            }
        }
        stops.sort((a, b) => a - b);
        // Avoid a trailing phantom step when the last section already reaches its content.
        return stops.filter((v, i) => i === 0 || v - stops[i - 1] > 5);
    }
    function getWheelStops() {
        const y = window.scrollY;
        const metrics = sections.map(section => ({
            top: y + section.getBoundingClientRect().top,
            contentBottom: y + sectionContentBounds(section).bottom
        }));
        return buildWheelStops(metrics, viewportHeight(), pageMaxScroll());
    }
    function goToSection(section, wheel = false) {
        stopJump();
        const start = window.scrollY;
        const end = Math.max(0, Math.min(pageMaxScroll(),
            typeof section === 'number' ? section : start + section.getBoundingClientRect().top));
        const delta = end - start;
        if (reduce.matches || Math.abs(delta) < 2) {
            window.scrollTo({ top: end, behavior: 'instant' });
            return;
        }
        const duration = wheel ? Math.min(720, Math.max(480, 560 * Math.abs(delta) / viewportHeight())) : Math.min(1050, 520 + 180 * Math.abs(delta) / viewportHeight());
        const begin = performance.now();
        function step(now) {
            const t = Math.min(1, Math.max(0, (now - begin) / duration));
            window.scrollTo({ top: start + delta * (1 - Math.cos(Math.PI * t)) / 2, behavior: 'instant' });
            if (t < 1) jumpFrame = requestAnimationFrame(step);
            else { jumpFrame = 0; window.scrollTo({ top: end, behavior: 'instant' }); }
        }
        jumpFrame = requestAnimationFrame(step);
    }
    const desktop = matchMedia(current === 'main' ? '(min-width: 1280px) and (min-height: 560px) and (any-pointer: fine)' : '(min-width: 768px) and (min-height: 560px) and (any-pointer: fine)');
    function sectionWheel(e) {
        if (!desktop.matches || reduce.matches || e.ctrlKey || e.metaKey || e.shiftKey ||
            Math.abs(e.deltaY) <= Math.abs(e.deltaX) || !e.cancelable ||
            e.target.closest?.('input,textarea,select,[data-native-wheel],.overflow-y-auto,.overflow-auto')) return;
        if (travelling || root.classList.contains('nav-open') || !sections.length) return;
        const direction = Math.sign(e.deltaY);
        if (!direction) return;
        const time = performance.now();
        const continuing = direction === previousDirection && time - previousWheel < 160;
        previousWheel = time;
        previousDirection = direction;
        e.preventDefault();
        // One physical gesture (including trackpad inertia) = one transition.
        // Lock while animating. A fresh gesture immediately after completion works.
        if (jumpFrame || continuing) return;
        const y = window.scrollY;
        const stops = getWheelStops();
        const ordered = direction > 0 ? stops : stops.slice().reverse();
        const target = ordered.find(v => direction * (v - y) > 8);
        if (target !== undefined) goToSection(target, true);
    }

    function syncWheel() {
        window.removeEventListener('wheel', sectionWheel);
        previousWheel = -Infinity;
        previousDirection = 0;
        if (current === 'main' && desktop.matches && !reduce.matches)
            window.addEventListener('wheel', sectionWheel, { passive: false });
    }
    desktop.addEventListener('change', syncWheel);
    reduce.addEventListener('change', syncWheel);
    syncWheel();
    const sectionNames = {
        'section-main': '메인 화면',
        'section-more': '포트폴리오 소개',
        'section-showcase': '팀 프로젝트',

        'showcase-05': '개인 프로젝트',
        'section-preview': '사이트 미리보기',
        'section-reflections': '프로젝트 제작 소감',
        'section-resume': '이력서',
        'section-coverletter': '자기소개서'
    };
    function buildSectionNav() {
        stopJump();
        rebuildQueued = false;

        let nav = document.getElementById('sectionNav');
        if (!nav) {
            nav = document.createElement('nav');
            nav.id = 'sectionNav';
            nav.className = 'section-nav';
            nav.setAttribute('aria-label', '섹션 이동');
            document.body.appendChild(nav);
        }
        nav.textContent = '';
        if (observer) observer.disconnect();

        sections = visibleSections();
        nav.hidden = sections.length < 2;

        stars = sections.map((sec, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'section-star';
            const name =
                sectionNames[sec.id] ||
                (sec.id.endsWith('-overview') ? '프로젝트 소개' : '주요 기능과 개발 과정');
            btn.setAttribute('aria-label', name + ' 이동');
            btn.dataset.name = name;
            btn.appendChild(span('section-star-shape'));
            btn.addEventListener('click', () => {
                goToSection(sec);
            });
            nav.appendChild(btn);
            return btn;
        });

        // 현재 위치: 화면 한가운데 띠에 걸친 섹션을 "지금 섹션"으로 봅니다.
        const initial = sections.findIndex((sec) => {
            const r = sec.getBoundingClientRect();
            const mid = window.innerHeight / 2;
            return r.top <= mid && r.bottom > mid;
        });
        setActive(initial < 0 ? 0 : initial);

        observer = new IntersectionObserver(
            (entries) => {
                if (current === 'resume') { syncResumeActive(); return; }
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(sections.indexOf(entry.target));
                });
            },
            { rootMargin: '-45% 0px -45% 0px' }
        );
        sections.forEach((sec) => observer.observe(sec));
    }

    function syncResumeActive() {
        if (!sections.length) return;
        const maximum = pageMaxScroll();
        if (maximum > 0 && window.scrollY >= maximum - 2) {
            setActive(sections.length - 1);
            return;
        }
        const mid = viewportHeight() / 2;
        const index = sections.findIndex(sec => sec.getBoundingClientRect().bottom > mid);
        setActive(index < 0 ? sections.length - 1 : index);
    }
    if (current === 'resume') {
        let resumeScrollFrame = 0;
        window.addEventListener('scroll', () => {
            if (resumeScrollFrame) return;
            resumeScrollFrame = requestAnimationFrame(() => {
                resumeScrollFrame = 0;
                syncResumeActive();
            });
        }, { passive: true });
    }

    function queueRebuild() {
        if (rebuildQueued) return;
        rebuildQueued = true;
        requestAnimationFrame(buildSectionNav);
    }

    /* ---------- 배경의 별처럼: 네 행성이 화면 가장자리를 따라 중심 기준 시계 방향(오른쪽 방향)으로 공전 ---------- */
    const BASE_OMEGA = (Math.PI * 2) / 85; // 기준 속도 (약 85초에 한 바퀴)
    const SPEED_BIAS = 0.12; // 전체 궤도에 같은 속도 변화를 적용해 순서와 간격 유지
    const N = 30; // 궤도 모양: 위쪽에 모인 납작한 둥근 사각형
    const deg = (v) => (v * Math.PI) / 180;
    // 시작 자리: 왼쪽 / 위 왼쪽 / 위 오른쪽 / 오른쪽 (화면 좌표계: 시계 방향이 +)
    // 시작 자리: 왼쪽 / 위 왼쪽 / 위 오른쪽 / 오른쪽 (화면 좌표계: 시계 방향이 +)
    const HOME = [deg(153), deg(243), deg(333), deg(423)];
    let orbitFrozen = root.classList.contains('planet-arriving');
    let amp = orbitFrozen ? 0 : 1; // 둥둥 흔들림 세기 (도착 안착 중에는 0)
    let lastT = 0;
    let orbitRaf = 0;
    const theta = {};
    let ring = []; // 궤도 순서(앞사람 = 다음 항목)
    const wobble = {};

    function setupOrbit() {
        // 현재 페이지 행성은 "위 왼쪽" 자리에서 불이 켜진 채 시작합니다.
        const activeIndex = MENU.findIndex((m) => m.key === current);
        // 시작 위치만 회전시키고 01 → 02 → 03 → 04의 순환 순서는 유지.
        const order = MENU.map((_, i) => MENU[(activeIndex + i + MENU.length - 1) % MENU.length].key);
        order.forEach((k, i) => {
            theta[k] = HOME[i];
        });
        ring = order;
        MENU.forEach((m, i) => {
            wobble[m.key] = {
                fx: 0.11 + i * 0.017,
                fy: 0.15 + i * 0.013,
                px: i * 1.7,
                py: i * 2.3 + 1
            };
        });
        measure();
        window.addEventListener(
            'resize',
            () => {
                measure();
                scheduleOrbitFrame();
            },
            { passive: true }
        );
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
        window.addEventListener('load', measure, { once: true });
        document.addEventListener('visibilitychange', scheduleOrbitFrame);
        if (typeof compact.addEventListener === 'function')
            compact.addEventListener('change', scheduleOrbitFrame);
        scheduleOrbitFrame();
    }

    // 크기/글자 크기는 리사이즈 때만 다시 읽습니다 (매 프레임 레이아웃 계산 방지).
    const cache = { fs: 16, w: {}, h: {}, lw: {}, lh: {}, lanes: false, tablet: false, left: 0, right: 0 };
    const labelState = {};
    const compact = window.matchMedia(current === 'main' ? '(max-width: 1279px)' : '(max-width: 767px)'); // 메인 태블릿/모바일은 햄버거 메뉴
    function measure() {
        cache.fs = parseFloat(getComputedStyle(root).fontSize) || 16;
        const main = document.getElementById('main');
        if (main && current === 'main') {
            const cs = getComputedStyle(main);
            const vw = document.documentElement.clientWidth || innerWidth;
            const left = parseFloat(cs.paddingLeft) || 108;
            const right = parseFloat(cs.paddingRight) || 108;
            cache.tablet = vw < 1280;
            // Keep the original continuous perimeter orbit on every desktop height.
            // Only the narrow tablet layout uses its compact, collision-safe lane.
            cache.lanes = cache.tablet;
            cache.left = left / 2;
            cache.right = vw - (right + 48) / 2;
            root.classList.toggle('orbit-lanes', cache.lanes);
            root.style.setProperty('--orbit-icon-width', Math.max(48, Math.min(cache.tablet ? 72 : 88, left - 24, cache.tablet ? left - 24 : right - 60)) + 'px');
            root.style.setProperty('--orbit-label-width', Math.max(76, Math.min(cache.tablet ? 94 : 108, left - 16, cache.tablet ? left - 16 : right - 60)) + 'px');
        }
        MENU.forEach((m) => {
            const el = planetEls[m.key];
            if (!el) return;
            cache.w[m.key] = el.offsetWidth;
            cache.h[m.key] = el.offsetHeight;
            const lb = el.querySelector('.planet-label');
            cache.lw[m.key] = lb ? lb.offsetWidth : 0;
            cache.lh[m.key] = lb ? lb.offsetHeight : 0;
        });
    }

    function scheduleOrbitFrame() {
        if (current !== 'main' || orbitRaf || document.hidden || compact.matches) return;
        orbitRaf = requestAnimationFrame(orbitFrame);
    }

    function orbitFrame(t, initial = false) {
        orbitRaf = 0;
        if (current !== 'main' || document.hidden || compact.matches) {
            lastT = 0;
            return;
        }
        // 화면 전환 오버레이가 활성화되면 RAF 루프를 완전히 멈춥니다.
        // reset()/playArrival() 종료 시 조건을 확인해 다시 예약합니다.
        const transitionClasses = root.classList;
        if (
            !initial &&
            (transitionClasses.contains('planet-travel') ||
                transitionClasses.contains('planet-cover') ||
                transitionClasses.contains('planet-arriving') ||
                transitionClasses.contains('planet-reveal'))
        ) {
            lastT = 0;
            return;
        }
        if (lastT && t - lastT < 1000 / 60 - 0.5) {
            scheduleOrbitFrame();
            return;
        }
        const dt = lastT ? Math.min(0.1, (t - lastT) / 1000) : 0;
        lastT = t;
        const moving = !orbitFrozen && !travelling;
        const still = reduce.matches;
        amp += ((moving && !still ? 1 : 0) - amp) * Math.min(1, dt * 2.5);

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const fs = cache.fs;
        // Tablets retain the compact side lane; desktop always follows its original orbit.
        if (cache.lanes) {
            MENU.forEach((item, i) => {
                const el = planetEls[item.key];
                if (!el) return;
                const side = cache.tablet || i < 2 ? cache.left : cache.right;
                const count = cache.tablet ? 4 : 2;
                const slot = cache.tablet ? i : i % 2;
                const cell = vh / count;
                const labelHeight = cache.lh[item.key] || 22;
                const groupHeight = cache.h[item.key] + 6 + labelHeight;
                const free = Math.max(0, (cell - groupHeight) / 2 - 2);
                const wave = Math.sin(t / 1800 + i * 1.7) * Math.min(10, free) * amp;
                const x = side + Math.sin(t / 2300 + i * 1.1) * 3 * amp;
                const y = cell * (slot + .5) - (labelHeight + 6) / 2 + wave;
                el.style.transform = `translate(${(x - cache.w[item.key] / 2).toFixed(1)}px, ${(y - cache.h[item.key] / 2).toFixed(1)}px)`;
                el.classList.remove('is-up');
                el.style.setProperty('--lx', '0px');
            });
            scheduleOrbitFrame();
            return;
        }
        // 궤도: 화면 화면 중앙 기준 큰 둥근 사각형 (위쪽은 오른쪽으로, 아래쪽은 왼쪽으로 돕니다)
        const rail = sections.length > 1 ? 48 : 0;
        const rx = (vw - rail) / 2 - 3.7 * fs;
        const ry = vh / 2 - 3.45 * fs; // 위쪽 줄이 화면 맨 위에 바짝 붙도록
        const cx = (vw - rail) / 2;
        const cy = vh / 2; // 화면 중앙 기준으로 한 바퀴
        const geo = {};
        MENU.forEach((item) => {
            const el = planetEls[item.key];
            if (!el) return;
            const w = cache.w[item.key];
            const h = cache.h[item.key];
            const d = w * item.disc;
            const a = theta[item.key];
            const ca = Math.cos(a),
                sa = Math.sin(a);
            const k = 1 / Math.pow(Math.pow(Math.abs(ca), N) + Math.pow(Math.abs(sa), N), 1 / N);
            geo[item.key] = {
                el,
                w,
                h,
                ca,
                r: Math.max(d / 2, w * 0.42), // 토성은 고리까지 감안
                x: cx + rx * ca * k,
                y: cy + ry * sa * k
            };
        });

        // 모든 행성에 같은 각속도를 적용: 장시간 실행해도 추월하거나 순서가 뒤바뀌지 않습니다.
        const tt = t / 1000;
        if (moving && !still && ring.length) {
            const step = dt * BASE_OMEGA * (1 + SPEED_BIAS * Math.cos(theta[ring[0]]));
            ring.forEach((key) => { theta[key] = (theta[key] + step) % (Math.PI * 2); });
        }

        MENU.forEach((item) => {
            const g = geo[item.key];
            if (!g) return;
            const w8 = wobble[item.key];
            const bx = Math.sin(tt * w8.fx * 6.283 + w8.px) * 0.38 * fs * amp; // 좌우 둥둥
            const by = Math.sin(tt * w8.fy * 6.283 + w8.py) * 0.32 * fs * amp; // 위아래 둥둥
            g.el.style.transform = `translate(${(g.x - g.w / 2 + bx).toFixed(1)}px, ${(g.y - g.h / 2 + by).toFixed(1)}px)`;

            // 이름표: 행성이 화면 아래쪽에 있으면 위쪽에, 화면 가장자리에서는 안쪽으로 밀어 항상 보이게
            const key = item.key;
            const up = g.y > vh * 0.6;
            const half = (cache.lw[key] || 0) / 2 + 12;
            const lx = Math.round(Math.min(Math.max(g.x, half), vw - rail - half) - g.x);
            const st = labelState[key] || (labelState[key] = { up: null, lx: null });
            if (st.up !== up) {
                st.up = up;
                g.el.classList.toggle('is-up', up);
            }
            if (st.lx !== lx) {
                st.lx = lx;
                g.el.style.setProperty('--lx', lx + 'px');
            }
        });
        scheduleOrbitFrame();
    }

    /* ---------- 모바일: 오른쪽 위 햄버거 메뉴 ---------- */
    function buildBurger() {
        if (document.getElementById('navBurger')) return;
        const btn = document.createElement('button');
        btn.id = 'navBurger';
        btn.type = 'button';
        btn.className = 'nav-burger';
        btn.setAttribute('aria-label', '메뉴 열기');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', 'navSheet');
        btn.innerHTML = '<span class="nav-burger-bars" aria-hidden="true"><i></i><i></i><i></i></span>';

        const sheet = document.createElement('nav');
        sheet.id = 'navSheet';
        sheet.className = 'nav-sheet';
        sheet.setAttribute('aria-label', '주 메뉴');
        MENU.forEach((item) => {
            const a = document.createElement('a');
            a.href = item.href;
            a.appendChild(span('nav-sheet-dot'));
            const t = document.createElement('span');
            t.textContent = item.label;
            a.appendChild(t);
            if (item.key === current) a.setAttribute('aria-current', 'page');
            sheet.appendChild(a);
        });

        function setOpen(on) {
            sheet.classList.toggle('is-open', on);
            root.classList.toggle('nav-open', on);
            btn.setAttribute('aria-expanded', String(on));
            btn.setAttribute('aria-label', on ? '메뉴 닫기' : '메뉴 열기');
        }
        btn.addEventListener('click', () => setOpen(!sheet.classList.contains('is-open')));
        sheet.addEventListener('click', (e) => {
            const a = e.target.closest('a');
            if (!a) {
                setOpen(false);
                return;
            }
            if (a.getAttribute('aria-current') === 'page') {
                e.preventDefault();
                setOpen(false);
                window.scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' });
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setOpen(false);
        });
        window.addEventListener('resize', () => {
            if (!compact.matches) setOpen(false);
        });
        window.addEventListener('pageshow', () => setOpen(false));

        document.body.appendChild(sheet);
        document.body.appendChild(btn);
    }

    function init() {
        if (current !== 'main') {
            root.classList.add('is-subpage');
            root.classList.remove('planet-arriving', 'planet-reveal', 'planet-cover');
            try { sessionStorage.removeItem('planetArrive'); } catch (_) { }
        }
        buildPlanets();
        buildBurger();
        if (current === 'main') setupOrbit();
        buildSectionNav();
        if (current === 'main') {
            const main = document.getElementById('main');
            if (main && typeof ResizeObserver !== 'undefined') {
                const observer = new ResizeObserver(() => { measure(); scheduleOrbitFrame(); });
                observer.observe(main);
            }
        }

        // 프로젝트 소개 페이지: 프로젝트 탭을 바꾸면 보이는 섹션이 달라지므로 다시 만듭니다.
        const watch = new MutationObserver(queueRebuild);
        document.querySelectorAll('[role="tabpanel"]').forEach((el) => {
            watch.observe(el, { attributes: true, attributeFilter: ['class'] });
        });

        if (root.classList.contains('planet-arriving')) {
            cancelAnimationFrame(orbitRaf);
            orbitFrame(performance.now(), true);
            playArrival();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
