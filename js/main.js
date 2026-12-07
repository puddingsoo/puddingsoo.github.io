/* Home · Work · About · Research 페이지 렌더링
 * 각 페이지에 있는 영역(id)만 찾아서 그려요 */

const $ = (id) => document.getElementById(id);
const arrowIcon = ICON.arrow.replace('<svg', '<svg class="arrow"');

const tagList = (tags) =>
  tags && tags.length ? `<div class="card-tags">${tags.map((t) => `<span class="tag">#${t}</span>`).join('')}</div>` : '';

/* Home ----------------------------------------------------------------- */
function renderHome() {
  if (!$('homeTitle')) return;
  $('homeTitle').textContent = HOME.title;
  $('homeLead').innerHTML = PROFILE.heroLead;
  $('homeSub').textContent = PROFILE.heroSub;
  $('homeTags').innerHTML = HOME.tags.map((t) => `<span>${t}</span>`).join('');

  $('featured').innerHTML = HOME.featured.map((f, i) => `
    <a class="index-card reveal" href="${f.link}">
      <div class="index-media" style="background:${f.color}"><img src="${f.img}" alt="${f.title} 화면" loading="${i ? 'lazy' : 'eager'}"></div>
      <div class="index-body">
        <div class="index-meta"><span class="index-no">${String(i + 1).padStart(2, '0')}</span><span class="index-chip">${f.chip}</span></div>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
        <div class="index-foot"><span>${f.period}</span><span class="index-go">자세히 보기 ${arrowIcon}</span></div>
      </div>
    </a>`).join('');
}

/* Work ----------------------------------------------------------------- */
function mockMedia(mock, alt) {
  const img = `<img src="${mock.src}" alt="${alt}" loading="lazy">`;
  if (mock.type === 'browser') {
    return `<div class="device browser"><div class="browser-bar"><i></i><i></i><i></i></div><div class="screen">${img}</div></div>`;
  }
  return `<div class="device phone"><div class="screen">${img}</div></div>`;
}

function workCard(it) {
  const p = PROJECTS.find((x) => x.id === it.id);
  if (!p) return '';
  const color = it.color || p.coverBg || 'var(--bg-soft)';
  const media = it.img
    ? `<img src="${it.img}" alt="${p.title} 화면" loading="lazy">`
    : it.mock
      ? mockMedia(it.mock, `${p.title} 화면`)
      : `<img class="is-contain" src="${p.thumb}" alt="${p.title} 대표 이미지" loading="lazy">`;
  return `
    <a class="index-card reveal" href="project.html?id=${p.id}">
      <div class="index-media${it.mock && !it.img ? ` card-mock mock-${it.mock.type}` : ''}" style="background:${color}">${media}</div>
      <div class="index-body">
        <div class="index-meta"><span class="index-chip">${it.category || p.category}</span></div>
        <h3>${p.title}</h3>
        <p>${it.desc || p.summary}</p>
        ${tagList(it.tags)}
      </div>
    </a>`;
}

function renderWork() {
  if (!$('workGroups')) return;
  // 스크롤하면 위에 붙어 있는 구역 탭
  $('workTabs').innerHTML = WORK.map((g) => `<a href="#${g.id}">${g.tab || g.title}</a>`).join('');
  $('workGroups').innerHTML = WORK.map((g, i) => `
    <section class="work-group" id="${g.id}">
      <div class="pgroup-head reveal">
        <span class="pgroup-no">${String(i + 1).padStart(2, '0')}</span>
        <div>
          <h2>${g.title}</h2>
          ${g.sub ? `<p>${g.sub}</p>` : ''}
        </div>
      </div>
      <div class="index-grid${g.items.length === 1 ? ' is-single' : ''}">${g.items.map(workCard).join('')}</div>
    </section>`).join('');

  // Home 카드처럼 work.html#solpay 로 들어오면, 그린 뒤 해당 구역으로 이동
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }

  const tabs = [...$('workTabs').querySelectorAll('a')];
  initScrollSpy(tabs, 180);
  // 모바일에서 탭이 가로로 넘칠 때, 지금 탭이 보이도록 옆으로 밀어줘요
  window.addEventListener('scroll', () => {
    const a = $('workTabs').querySelector('a.active');
    if (a) $('workTabs').scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' });
  }, { passive: true });
}

/* About ---------------------------------------------------------------- */
function renderAbout() {
  if (!$('aboutLead')) return;
  $('aboutLead').innerHTML = PROFILE.aboutTitle;
  $('aboutTags').innerHTML = PROFILE.aboutTags.map((t) => `<span class="tag">#${t}</span>`).join('');
  $('aboutBody').textContent = PROFILE.aboutBody;

  $('principles').innerHTML = PROFILE.principles
    .map((p) => `<div class="principle reveal"><h3>${p.title}</h3><p>${p.body}</p></div>`)
    .join('');

  // 케이스스터디가 실제로 있는 프로젝트만 링크로 걸어요 (없으면 텍스트로 표시)
  const tlTitle = (t) => {
    const id = t.link && new URLSearchParams(t.link.split('?')[1]).get('id');
    return id && PROJECTS.some((p) => p.id === id) ? `<a href="${t.link}">${t.title}</a>` : t.title;
  };
  const tlChildren = (list) => `
    <ul class="tl-children">${list.map((c) => `
      <li class="tl-child">
        <div class="tl-child-date">${c.date}</div>
        <div>
          <div class="tl-child-title">${tlTitle(c)}</div>
          <div class="tl-meta">${c.meta}</div>
        </div>
      </li>`).join('')}
    </ul>`;
  const groups = [
    { label: 'Work', kinds: ['work', 'project'] },
    { label: 'Education', kinds: ['edu'] },
    { label: 'Activity · License', kinds: ['activity'] },
  ];
  $('timeline').innerHTML = groups
    .map((g) => ({ ...g, items: TIMELINE.filter((t) => g.kinds.includes(t.kind)) }))
    .filter((g) => g.items.length)
    .map((g) => `
    <div class="tl-group">
      <h4 class="tl-group-title reveal">${g.label}</h4>
      <ol class="timeline">${g.items.map((t) => `
        <li class="tl-item kind-${t.kind} reveal">
          <div class="tl-date">${t.date}</div>
          <div class="tl-body">
            <div class="tl-title">${tlTitle(t)}</div>
            <div class="tl-meta">${t.meta}</div>
            ${t.children ? tlChildren(t.children) : ''}
          </div>
        </li>`).join('')}
      </ol>
    </div>`)
    .join('');

  $('skills').innerHTML = SKILLS.map(
    (s) => `
    <div class="skill reveal">
      <h4>${s.area}</h4>
      <div>
        <ul>${s.items.map((i) => `<li>${i}</li>`).join('')}</ul>
        ${s.tools ? `<p class="tools">${s.tools}</p>` : ''}
      </div>
    </div>`
  ).join('');
}

/* Research ------------------------------------------------------------- */
function renderPapers() {
  if (!$('papers')) return;
  $('papers').innerHTML = PAPERS.map((p) => {
    const links = [];
    if (p.caseId) links.push(`<a class="chip solid" href="project.html?id=${p.caseId}&from=research">자세히 보기</a>`);
    if (p.url) links.push(`<a class="chip" href="${p.url}" target="_blank" rel="noopener">논문 보기 ${ICON.out}</a>`);
    if (p.extra) links.push(`<a class="chip" href="${p.extra.url}" target="_blank" rel="noopener">${p.extra.label} ${ICON.out}</a>`);
    return `
      <article class="paper reveal">
        <div class="paper-date">${p.date}</div>
        <div>
          <h3>${p.title}</h3>
          <p class="paper-venue">${p.venue}</p>
        </div>
        <div class="paper-links">${links.join('')}</div>
      </article>`;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderWork();
  renderAbout();
  renderPapers();
  initReveal();
});
