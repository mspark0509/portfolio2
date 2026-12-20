const projectsData = {
    kwangjuyo: {
        title: 'Kwangjuyo',
        url: 'https://kwangjuyo-portfolio.vercel.app/',
        urlDisplay: 'kwangjuyo-portfolio.vercel.app/'
    },
    arcana: {
        title: 'ARCANA · The Oath of Rift',
        url: 'https://mspark0509.github.io/game/',
        urlDisplay: 'mspark0509.github.io/game/'
    },
    indebox: {
        title: 'Indebox',
        url: 'https://indebox-portfolio-theta.vercel.app/',
        urlDisplay: 'indebox-portfolio-theta.vercel.app/'
    },
    coupangplay: {
        title: 'Coupang Play',
        url: 'https://cupangplay-ott.vercel.app/',
        urlDisplay: 'cupangplay-ott.vercel.app/'
    },
    haevichi: {
        title: 'Haevichi Hotel & Resort',
        url: 'https://mspark0509.github.io/haevichi-test-server/',
        urlDisplay: 'mspark0509.github.io/haevichi-test-server/'
    },
    byheydey: {
        title: 'ByHeyDey Furniture & Living',
        url: 'https://wjdqhal.github.io/byheydey-fin/',
        urlDisplay: 'wjdqhal.github.io/byheydey-fin/'
    }
};

let currentActiveProject = 'haevichi';

function selectProjectDetail(projectKey) {
    if (!Object.hasOwn(projectsData, projectKey)) return;
    currentActiveProject = projectKey;
    const data = projectsData[projectKey];

    document.querySelectorAll('.work-tabs button').forEach((btn) => {
        const active = btn.id === 'tab-btn-' + projectKey;
        btn.setAttribute('aria-selected', String(active));
        btn.tabIndex = active ? 0 : -1;
        document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('hidden', !active);
    });

    document.getElementById('preview-title-badge').textContent = data.title;
    document.getElementById('preview-url-text').textContent = data.urlDisplay;
    document.getElementById('preview-url-link').href = data.url;
    document.getElementById('direct-site-btn').href = data.url;

    const iframe = document.getElementById('project-iframe');
    if (iframe && iframe.getAttribute('src') !== data.url) {
        iframe.title = data.title + ' 실시간 미리보기';
        iframe.src = data.url;
    }
}

function setViewportMode(mode) {
    const mockupContainer = document.getElementById('mockup-container');
    const btnDesktop = document.getElementById('vp-btn-desktop');
    const btnMobile = document.getElementById('vp-btn-mobile');
    if (!mockupContainer || !btnDesktop || !btnMobile) return;

    if (mode === 'mobile') {
        mockupContainer.style.width = 'min(430px, 100%)';
        btnMobile.className =
            'px-3 py-1 rounded text-xs font-mono bg-neutral-800 text-white flex items-center gap-1.5 transition-colors';
        btnDesktop.className =
            'px-3 py-1 rounded text-xs font-mono text-neutral-400 hover:text-white flex items-center gap-1.5 transition-colors';
    } else {
        mockupContainer.style.width = '100%';
        btnDesktop.className =
            'px-3 py-1 rounded text-xs font-mono bg-neutral-800 text-white flex items-center gap-1.5 transition-colors';
        btnMobile.className =
            'px-3 py-1 rounded text-xs font-mono text-neutral-400 hover:text-white flex items-center gap-1.5 transition-colors';
    }
}

function toggleFullscreenIframe() {
    const url = projectsData[currentActiveProject].url;
    window.open(url, '_blank', 'noopener,noreferrer');
}

document.getElementById('vp-btn-desktop').addEventListener('click', () => setViewportMode('desktop'));
document.getElementById('vp-btn-mobile').addEventListener('click', () => setViewportMode('mobile'));
document.getElementById('preview-fullscreen').addEventListener('click', toggleFullscreenIframe);

const buttons = Array.from(document.querySelectorAll('.work-tabs button'));
buttons.forEach((btn, i) => {
    btn.onclick = () => {
        const key = btn.id.slice(8);
        if (currentActiveProject === key) return;
        history.pushState(null, '', '#' + key);
        selectProjectDetail(key);
    };
    btn.onkeydown = (e) => {
        const next = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: buttons.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        const target = buttons[(next + buttons.length) % buttons.length];
        target.focus();
        target.click();
    };
});
function readProject() {
    const key = location.hash.slice(1);
    selectProjectDetail(Object.hasOwn(projectsData, key) ? key : 'haevichi');
}
window.addEventListener('hashchange', readProject);
window.addEventListener('popstate', readProject);
readProject();
