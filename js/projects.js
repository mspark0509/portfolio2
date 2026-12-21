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

let viewportMode = 'desktop';
const viewportWidths = { desktop: 1216, tablet: 1040, mobile: 390 };
const viewportButtons = Object.fromEntries(Object.keys(viewportWidths).map(key => [key, document.getElementById('vp-btn-'+key)]));
function layoutPreview() {
    const viewer = document.querySelector('.preview-viewer');
    const container = document.getElementById('mockup-container');
    const iframe = document.getElementById('project-iframe');
    if (!viewer || !container || !iframe) return;
    const available = Math.max(1, viewer.clientWidth - 24);
    const width = viewportMode === 'desktop' && available >= 1040 ? available : viewportWidths[viewportMode];
    const scale = Math.min(1, available / width);
    const displayHeight = Math.round(Math.min(1180, Math.max(620, innerHeight * 1.12)));
    container.style.width = Math.min(width, available) + 'px';
    container.style.height = displayHeight + 'px';
    iframe.style.width = width + 'px';
    iframe.style.height = Math.round(displayHeight / scale) + 'px';
    iframe.style.transformOrigin = 'top left';
    iframe.style.transform = 'scale(' + scale + ')';
}
function setViewportMode(mode) {
    if (!Object.hasOwn(viewportWidths, mode)) return;
    viewportMode = mode;
    Object.entries(viewportButtons).forEach(([key,btn]) => {
        if(!btn) return;
        btn.setAttribute('aria-pressed',String(key===mode));
        btn.classList.toggle('is-selected',key===mode);
    });
    layoutPreview();
}
function toggleFullscreenIframe() {
    const url = projectsData[currentActiveProject].url;
    window.open(url, '_blank', 'noopener,noreferrer');
}

Object.entries(viewportButtons).forEach(([key,btn]) => btn?.addEventListener('click',()=>setViewportMode(key)));
const previewViewer = document.querySelector('.preview-viewer');
if (previewViewer) new ResizeObserver(layoutPreview).observe(previewViewer);
setViewportMode(innerWidth < 768 ? 'mobile' : innerWidth < 1280 ? 'tablet' : 'desktop');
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
