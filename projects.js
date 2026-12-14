// ===== 공통 페이지 기능 =====

// Scroll Progress Tracker — 프레임당 최대 한 번만 DOM을 갱신합니다.
let scrollProgressTicking = false;
function updateScrollProgress() {
    const progress = document.getElementById('scrollProgress');
    if (!progress) {
        scrollProgressTicking = false;
        return;
    }
    const root = document.documentElement;
    const height = root.scrollHeight - root.clientHeight;
    const scrolled = height > 0 ? ((window.scrollY || root.scrollTop) / height) * 100 : 0;
    progress.style.width = scrolled + '%';
    scrollProgressTicking = false;
}
window.addEventListener('scroll', () => {
    if (scrollProgressTicking) return;
    scrollProgressTicking = true;
    requestAnimationFrame(updateScrollProgress);
}, { passive: true });

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    const button = document.getElementById('mobileMenuBtn');
    if (!mobileMenu || !menuIcon || !button) return;

    if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        menuIcon.className = "fa-solid fa-xmark text-xl";
        button.setAttribute('aria-expanded', 'true');
        button.setAttribute('aria-label', '모바일 메뉴 닫기');
    } else {
        mobileMenu.classList.add('hidden');
        menuIcon.className = "fa-solid fa-bars text-xl";
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', '모바일 메뉴 열기');
    }
}

// Contact Modal Controllers
function openContactModal() {
    const modal = document.getElementById('contactModal');
    if (!modal) return;
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.setAttribute('aria-hidden', 'false');
    const firstField = modal.querySelector('input, textarea, button');
    if (firstField) firstField.focus();
}

function closeContactModal() {
    const modal = document.getElementById('contactModal');
    if (!modal) return;
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.setAttribute('aria-hidden', 'true');
}

// Handle Form Submission Simulator
function handleContactSubmit(e) {
    e.preventDefault();
    closeContactModal();
    showToast("메시지가 성공적으로 전달되었습니다! 조속히 답장드리겠습니다.");
}

// Toast Notification System
let toastTimer = 0;
function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMessage');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');

    // 연속 호출 시 이전 타이머가 새 토스트를 조기에 닫지 않도록 하나만 유지합니다.
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
        toastTimer = 0;
    }, 3500);
}

// Scroll to Top Helper
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('keydown', (event) => {
    const modal = document.getElementById('contactModal');
    if (event.key === 'Escape' && modal && modal.getAttribute('aria-hidden') === 'false') {
        closeContactModal();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('contactModal');
    if (modal) modal.setAttribute('aria-hidden', 'true');
});


// ===== 프로젝트 소개 페이지 기능 =====
const projectsData = {
    kwangjuyo: {"title": "Kwangjuyo", "url": "https://kwangjuyo-portfolio.vercel.app/", "urlDisplay": "kwangjuyo-portfolio.vercel.app/"},
    arcana: {"title": "ARCANA · The Oath of Rift", "url": "https://mspark0509.github.io/game/", "urlDisplay": "mspark0509.github.io/game/"},
    indebox: {"title": "Indebox", "url": "https://indebox-portfolio-theta.vercel.app/", "urlDisplay": "indebox-portfolio-theta.vercel.app/"},
    coupangplay: {"title": "Coupang Play", "url": "https://cupangplay-ott.vercel.app/", "urlDisplay": "cupangplay-ott.vercel.app/"},
    haevichi: {
        title: "Haevichi Hotel & Resort",
        url: "https://mspark0509.github.io/haevichi-test-server/",
        urlDisplay: "mspark0509.github.io/haevichi-test-server/"
    },
    byheydey: {
        title: "ByHeyDey Furniture & Living",
        url: "https://wjdqhal.github.io/byheydey-fin/",
        urlDisplay: "wjdqhal.github.io/byheydey-fin/"
    }
};

let currentActiveProject = 'haevichi';

function selectProjectDetail(projectKey) {
    if (!projectsData[projectKey]) return;
    currentActiveProject = projectKey;
    const data = projectsData[projectKey];

    document.querySelectorAll('.work-tabs button').forEach(btn => {
        const active = btn.id === 'tab-btn-' + projectKey;
        btn.setAttribute('aria-selected', String(active));
        btn.tabIndex = active ? 0 : -1;
        document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('hidden', !active);
    });
    window.dispatchEvent(new Event('projectchange'));
    document.getElementById('preview-title-badge').textContent = data.title;
    document.getElementById('preview-url-text').textContent = data.urlDisplay;
    document.getElementById('preview-url-link').href = data.url;
    document.getElementById('direct-site-btn').href = data.url;

    const iframe = document.getElementById('project-iframe');
    if (iframe && iframe.src !== data.url) {
        iframe.title = data.title + ' 실시간 미리보기';
        iframe.contentWindow.location.replace(data.url);
    }
}

function setViewportMode(mode) {
    const mockupContainer = document.getElementById('mockup-container');
    const btnDesktop = document.getElementById('vp-btn-desktop');
    const btnMobile = document.getElementById('vp-btn-mobile');
    if (!mockupContainer || !btnDesktop || !btnMobile) return;

    if (mode === 'mobile') {
        mockupContainer.style.width = '430px';
        btnMobile.className = "px-3 py-1 rounded text-xs font-mono bg-neutral-800 text-white flex items-center gap-1.5 transition-colors";
        btnDesktop.className = "px-3 py-1 rounded text-xs font-mono text-neutral-400 hover:text-white flex items-center gap-1.5 transition-colors";
    } else {
        mockupContainer.style.width = '100%';
        btnDesktop.className = "px-3 py-1 rounded text-xs font-mono bg-neutral-800 text-white flex items-center gap-1.5 transition-colors";
        btnMobile.className = "px-3 py-1 rounded text-xs font-mono text-neutral-400 hover:text-white flex items-center gap-1.5 transition-colors";
    }
}

function toggleFullscreenIframe() {
    const url = projectsData[currentActiveProject].url;
    window.open(url, '_blank', 'noopener,noreferrer');
}


const buttons = Array.from(document.querySelectorAll('.work-tabs button'));
buttons.forEach((btn, i) => {
    btn.onclick = () => {
        const key = btn.id.slice(8);
        if (currentActiveProject === key) return;
        history.pushState(null, '', '#' + key);
        selectProjectDetail(key);
    };
    btn.onkeydown = e => {
        const next = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:buttons.length-1}[e.key];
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
readProject();
