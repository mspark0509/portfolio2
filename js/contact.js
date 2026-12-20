const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
let toastTimer;

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(contactForm);
    const recipient = 'mspark0509@gmail.com';
    const subject = '포트폴리오 문의 - ' + form.get('name');
    const body =
        '이름: ' + form.get('name') + '\n이메일: ' + form.get('email') + '\n\n' + form.get('message');
    const mailto =
        'mailto:' +
        recipient +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);

    toastMessage.textContent = '메일 앱에서 작성된 내용을 확인한 후 전송해 주세요.';
    toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(
        () => toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none'),
        4500
    );
    window.location.href = mailto;
});
