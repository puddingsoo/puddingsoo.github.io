/* 공통: 네비게이션, 등장 모션, 아이콘, [작성 필요] 표시 */

const ICON = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
};

/* 문자열 안의 '[작성 필요]'를 배지로 바꿔줍니다 */
function withTodo(str) {
  if (str == null || str === '') return '<span class="todo">작성 필요</span>';
  return String(str).replaceAll('[작성 필요]', '<span class="todo">작성 필요</span>');
}

function todoBlock(text) {
  return `<div class="todo-block"><b>[작성 필요]</b>${text || ''}</div>`;
}

/* 모든 페이지 공통: 상단 메뉴(GNB)와 하단 연락처를 그려요
 * <body data-page="home|work|about|research|project"> 로 현재 메뉴를 표시 */
const NAV_ITEMS = [
  { key: 'work', label: 'Work', href: 'work.html' },
  { key: 'about', label: 'About', href: 'about.html' },
  { key: 'research', label: 'Research', href: 'research.html' },
];

function renderChrome() {
  const page = document.body.dataset.page || '';
  const header = document.getElementById('nav');
  if (header) {
    header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html">Soojin An<span>.</span></a>
      <nav class="nav-links" id="navLinks" aria-label="주요 메뉴">
        ${NAV_ITEMS.map((n) => `<a href="${n.href}"${n.key === page ? ' class="active" aria-current="page"' : ''}>${n.label}</a>`).join('')}
        <a class="nav-cta" href="#contact">Contact</a>
      </nav>
      <button class="nav-toggle" id="navToggle" aria-label="메뉴 열기" aria-expanded="false" aria-controls="navLinks">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>`;
  }
  const footer = document.getElementById('contact');
  if (footer && typeof PROFILE !== 'undefined') {
    footer.innerHTML = `
    <div class="wrap">
      <p class="eyebrow">Contact</p>
      <h2>함께 더 나은 경험을<br>만들어가고 싶습니다.</h2>
      <p class="contact-closing">${PROFILE.closing}</p>
      <a class="contact-mail" href="mailto:${PROFILE.email}">${PROFILE.email}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>
      </a>
      <div class="footer-bottom">
        <span>© Soojin An</span>
        <a href="#top" onclick="window.scrollTo({top:0});return false;">맨 위로 ↑</a>
      </div>
    </div>`;
  }
}

function initNav() {
  renderChrome();
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  if (!nav) return;

  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('.nav-links a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }
}

function initReveal(root = document) {
  const els = root.querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
  els.forEach((el) => io.observe(el));
}

/* 스크롤 위치에 따라 메뉴 활성화 */
function initScrollSpy(links, offset = 120) {
  const items = links
    .map((a) => ({ a, el: document.getElementById(a.getAttribute('href').split('#')[1]) }))
    .filter((x) => x.el);
  if (!items.length) return;

  const update = () => {
    const y = window.scrollY + offset;
    let current = null;
    const visible = items.filter((x) => x.el.offsetParent !== null && x.a.offsetParent !== null);
    visible.forEach((x) => {
      if (x.el.getBoundingClientRect().top + window.scrollY <= y) current = x;
    });
    // 맨 아래까지 내리면 마지막 구역을 표시 (마지막 구역이 짧을 때)
    if (visible.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = visible[visible.length - 1];
    items.forEach((x) => x.a.classList.toggle('active', x === current));
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

document.addEventListener('DOMContentLoaded', initNav);
