// ===== 언어 사전 (기본: 한국어) =====
// HTML의 data-i18n="키"는 내용을, data-i18n-attr="속성:키"는 속성을 이 사전으로 채운다.
const I18N = {
  en: {
    'meta.title': 'LEOJUN Watch — A New Face on Your Wrist',
    'meta.desc': 'Everyday life, health and fashion. Discover the premium watch face collection by LEOJUN.',
    'nav.collection': 'Collection', 'nav.features': 'Features', 'nav.how': 'How to Install', 'nav.contact': 'Contact',
    'header.download': 'Download Now',
    'lang.switch': '한국어로 보기',
    'hero.view': 'Explore Faces', 'hero.how': 'How to Install',
    'stats.faces': 'Original watch faces', 'stats.downloads': 'Total downloads',
    'stats.rating': 'Average user rating', 'stats.compat': 'Fully compatible with Galaxy Watch',
    'collection.title': 'Find the watch face<br>that fits you today',
    'collection.lead': 'From classic analog to data dashboards and playful casual designs.<br class="pc">Every design is precisely optimized for the Galaxy Watch display.',
    'cat.all': 'All', 'cat.analog': 'Analog', 'cat.digital': 'Digital', 'cat.dashboard': 'Dashboard', 'cat.fun': 'Casual',
    'features.title': 'Beyond good looks —<br>design that cares for your day',
    'features.1.title': 'Health at a glance',
    'features.1.desc': 'Heart rate, steps and distance as complications — just raise your wrist to see how you\'re doing today.',
    'features.2.title': 'Battery-optimized AOD',
    'features.2.desc': 'A dedicated Always On Display layout cuts battery drain while keeping the design intact.',
    'features.3.title': 'Customize to your style',
    'features.3.desc': 'Freely change color themes and complications to match today\'s outfit and today\'s mood.',
    'how.title': 'Three simple steps',
    'how.1.title': 'Search on Galaxy Store', 'how.1.desc': 'Search for ‘LEOJUN’ on your phone or watch.',
    'how.2.title': 'Install your favorite', 'how.2.desc': 'Pick a watch face you love and tap Install.',
    'how.3.title': 'Apply on your watch', 'how.3.desc': 'Long-press the watch screen and select the new face. That\'s it.',
    'cta.title': 'Start today —<br>your first face is free.',
    'cta.desc': 'Plus 30% off every collection through December 31.',
    'cta.browse': 'Browse Collection',
    'common.store': 'Get it on Galaxy Store',
    'contact.title': 'Business &amp; Partnerships',
    'contact.desc': 'We welcome custom watch face projects and brand collaborations.',
    'contact.send': 'Send an Email',
    'contact.mailto': 'mailto:leojun0212@naver.com?subject=Partnership%20Inquiry',
    'footer.tagline': 'A new face on your wrist, every day.',
    'footer.products': 'Products', 'footer.all': 'All Collections', 'footer.new': 'New Releases', 'footer.best': 'Bestsellers',
    'footer.support': 'Support', 'footer.guide': 'Installation Guide', 'footer.faq': 'FAQ', 'footer.help': 'Customer Support',
    'footer.company': 'Company', 'footer.about': 'About the Brand', 'footer.partner': 'Partnerships', 'footer.privacy': 'Privacy Policy',
    'footer.tm': 'Galaxy Watch and Wear OS are trademarks of their respective owners.',
    'company.name': '<strong>LEOJUN</strong> (Business Registration No.: 553-61-00465)',
    'company.rep': 'Representative: HAN HYE RI',
    'company.addr': '90 Yangjae-daero 2-gil, Seocho-gu, Seoul 06767, Republic of Korea',
    'a11y.home': 'LEOJUN Watch home', 'a11y.nav': 'Main menu', 'a11y.menu': 'Open menu',
    'a11y.hero': 'Main banner', 'a11y.prev': 'Previous slide', 'a11y.next': 'Next slide', 'a11y.dots': 'Choose a slide',
    'a11y.stats': 'LEOJUN at a glance', 'a11y.filters': 'Category filter', 'a11y.close': 'Close',
    'a11y.dot': (n, tag) => `Slide ${n}: ${tag}`,
    'a11y.card': name => `View ${name} details`,
    'a11y.face': name => `${name} watch face`,
  },
  ko: {
    'meta.title': 'LEOJUN Watch — 당신의 손목 위, 새로운 얼굴',
    'meta.desc': '일상, 건강, 패션까지. LEOJUN이 만든 프리미엄 와치페이스 컬렉션을 만나보세요.',
    'nav.collection': '컬렉션', 'nav.features': '특징', 'nav.how': '설치 방법', 'nav.contact': '문의',
    'header.download': '지금 다운로드',
    'lang.switch': 'View in English',
    'hero.view': '와치페이스 보기', 'hero.how': '설치 방법',
    'stats.faces': '오리지널 와치페이스', 'stats.downloads': '누적 다운로드',
    'stats.rating': '평균 사용자 평점', 'stats.compat': 'Galaxy Watch 완벽 호환',
    'collection.title': '오늘의 나에게 맞는<br>와치페이스를 고르세요',
    'collection.lead': '클래식 아날로그부터 데이터 대시보드, 위트 있는 캐주얼까지.<br class="pc">모든 디자인은 Galaxy Watch 화면에 맞춰 정밀하게 최적화되어 있습니다.',
    'cat.all': '전체', 'cat.analog': '아날로그', 'cat.digital': '디지털', 'cat.dashboard': '대시보드', 'cat.fun': '캐주얼',
    'features.title': '보기 좋은 것을 넘어,<br>하루를 챙기는 디자인',
    'features.1.title': '건강을 한눈에',
    'features.1.desc': '심박수, 걸음 수, 이동 거리를 컴플리케이션으로 담아 손목만 들면 오늘의 컨디션이 보입니다.',
    'features.2.title': 'AOD 배터리 최적화',
    'features.2.desc': 'Always On Display 전용 레이아웃으로 배터리 소모를 줄이면서도 디자인은 그대로 유지합니다.',
    'features.3.title': '스타일에 맞춘 커스텀',
    'features.3.desc': '컬러 테마와 컴플리케이션을 자유롭게 바꿔 오늘의 옷차림, 오늘의 기분에 맞춰보세요.',
    'how.title': '3단계면 충분합니다',
    'how.1.title': 'Galaxy Store에서 검색', 'how.1.desc': '스마트폰 또는 워치에서 ‘LEOJUN’을 검색하세요.',
    'how.2.title': '원하는 페이스 설치', 'how.2.desc': '마음에 드는 와치페이스를 선택해 설치 버튼을 누르세요.',
    'how.3.title': '워치에서 적용', 'how.3.desc': '워치 화면을 길게 눌러 새 페이스를 선택하면 끝.',
    'cta.title': '지금 시작하면,<br>첫 와치페이스는 무료.',
    'cta.desc': '12월 31일까지 모든 컬렉션 30% 할인이 함께 적용됩니다.',
    'cta.browse': '컬렉션 둘러보기',
    'common.store': 'Galaxy Store에서 받기',
    'contact.title': '비즈니스 · 제휴 문의',
    'contact.desc': '커스텀 와치페이스 제작, 브랜드 콜라보레이션을 환영합니다.',
    'contact.send': '문의 메일 보내기',
    'contact.mailto': 'mailto:leojun0212@naver.com?subject=%EC%A0%9C%ED%9C%B4%20%EB%AC%B8%EC%9D%98',
    'footer.tagline': '당신의 손목 위, 매일 새로운 얼굴.',
    'footer.products': '제품', 'footer.all': '전체 컬렉션', 'footer.new': '신규 출시', 'footer.best': '베스트셀러',
    'footer.support': '지원', 'footer.guide': '설치 가이드', 'footer.faq': '자주 묻는 질문', 'footer.help': '고객센터',
    'footer.company': '회사', 'footer.about': '브랜드 소개', 'footer.partner': '제휴 문의', 'footer.privacy': '개인정보처리방침',
    'footer.tm': 'Galaxy Watch, Wear OS는 각 소유자의 상표입니다.',
    'company.name': '<strong>LEOJUN</strong> (사업자 번호: 553-61-00465)',
    'company.rep': '대표: 한혜리',
    'company.addr': '서울특별시 서초구 양재대로2길 90 (우 06767)',
    'a11y.home': 'LEOJUN Watch 홈', 'a11y.nav': '주 메뉴', 'a11y.menu': '메뉴 열기',
    'a11y.hero': '메인 배너', 'a11y.prev': '이전 슬라이드', 'a11y.next': '다음 슬라이드', 'a11y.dots': '슬라이드 선택',
    'a11y.stats': 'LEOJUN 지표', 'a11y.filters': '카테고리 필터', 'a11y.close': '닫기',
    'a11y.dot': (n, tag) => `${n}번 슬라이드: ${tag}`,
    'a11y.card': name => `${name} 자세히 보기`,
    'a11y.face': name => `${name} 와치페이스`,
  },
};

// 기본은 한국어. 사용자가 EN을 눌렀을 때만 영어를 기억한다.
// (저장 키 이름을 바꿔서, 예전 기본값(영어) 시절에 저장된 선택은 무시)
const LANG_KEY = 'leojun-lang';
let lang = 'ko';
try { if (localStorage.getItem(LANG_KEY) === 'en') lang = 'en'; } catch (e) {}
const t = key => I18N[lang][key] ?? I18N.en[key] ?? key;
const langListeners = [];   // 언어가 바뀔 때 다시 그려야 하는 부분(슬라이드, 카드, 모달)

// ===== 데이터 =====
const SLIDES = [
  { img: '001', color: '#b8f23a', /* 라임 그린 */ focus: 27, align: 'right', tag: 'DAILY ACTIVE',
    title: { ko: '달리는 모든 순간,<br>손목 위의 <b>페이스메이커</b>',
             en: 'Your <b>pacemaker</b><br>for every move' },
    desc: { ko: '출근길 라이딩부터 주말 트레킹까지. 시간, 배터리, 걸음 수를 한눈에 보여주는 데일리 와치페이스를 만나보세요.',
            en: 'From the morning ride to weekend trails. Time, battery and steps, all at a glance.' } },
  { img: '002', color: '#ffd60a', /* 옐로우 */ focus: 63, align: 'left', tag: 'FASHION',
    title: { ko: '오늘의 룩을 완성하는<br><b>마지막 액세서리</b>',
             en: 'The <b>final touch</b><br>to every look' },
    desc: { ko: '옷을 갈아입듯 와치페이스도 바꿔보세요. 컬러와 무드를 고르는 순간, 스타일이 완성됩니다.',
            en: 'Change your watch face like you change your outfit. Pick a color and a mood, and your style is complete.' } },
  { img: '003', focus: 50, focusY: 0, align: 'right', upper: true, tag: 'LIFESTYLE',
    title: { ko: '당신의 하루에<br><b>꼭 맞는</b> 와치페이스',
             en: 'A face that <b>fits</b><br>your every day' },
    desc: { ko: '아침 루틴부터 저녁의 여유까지. 일상의 리듬에 맞춰 꼭 필요한 정보만 담았습니다.',
            en: 'Morning routines to slow evenings — just what you need, all day.' } },
  { img: '004', focus: 25, align: 'left', narrow: true, descMax: 400, tag: 'EVERYDAY STYLE',
    title: { ko: '캐주얼에도 클래식에도,<br><b>나답게</b> 어울리는 얼굴',
             en: 'Any style,<br><b>always you</b>' },
    desc: { ko: '셔츠 한 장, 가죽 스트랩 하나에도.<br>어떤 차림에도 자연스럽게 어울립니다.',
            en: 'A simple shirt or a leather strap —<br>it suits whatever you wear.' } },
  { img: '005', color: '#f3dcb8', /* 밝은 베이지 */ focus: 55, align: 'left', narrow: true, descMax: 400, tag: 'WELLNESS',
    title: { ko: '쉬는 순간에도<br><b>챙겨주는</b> 시계',
             en: 'Quiet <b>care</b>,<br>even at rest' },
    desc: { ko: '수면, 심박, 스트레스까지.<br>쉬는 시간에도 컨디션을 먼저 살핍니다.',
            en: 'Sleep, heart rate and stress —<br>it keeps an eye on how you feel.' } },
  { img: '006', color: '#ff3b30', /* 레드 (와치 밴드 색에 맞춤) */ focus: 49, align: 'left', narrow: true, tag: 'HEALTH & FITNESS',
    title: { ko: '하루 10,000걸음,<br><b>건강</b>을 매일 기록하세요',
             en: 'Your <b>health</b>,<br>10,000 steps a day' },
    desc: { ko: '걸음 수, 심박수, 칼로리를 손목에서 바로.<br>운동이 즐거워지는 와치페이스.',
            en: 'Steps, heart rate and calories, right on your wrist. Watch faces that make working out fun.' } },
];

const WATCHES = [
  { file: 'aero-one', name: 'AERO ONE', cat: 'analog', glow: '#d4f53c', badge: 'BEST',
    desc: { ko: '크로노그래프 다이얼에 배터리·요일 서브다이얼을 담은 시그니처 아날로그.', en: 'Our signature analog: a chronograph dial with battery and day sub-dials.' } },
  { file: 'perfect-division', name: 'Perfect Division', cat: 'digital', glow: '#b5ff2a', badge: 'NEW',
    desc: { ko: '사선 하나로 날짜와 시간을 나눈 미니멀 디지털. 심박과 걸음 수까지.', en: 'Minimal digital split by a single diagonal — date and time, plus heart rate and steps.' } },
  { file: 'real-moon', name: 'Real Moon', cat: 'digital', glow: '#b9c0cc',
    desc: { ko: '실사 달 표면 위로 떠오르는 초 단위 시계와 건강 데이터.', en: 'Time to the second and health data rising over a photoreal lunar surface.' } },
  { file: 'gentle-modern_1', name: 'Gentle Modern', cat: 'analog', glow: '#e9b88c',
    desc: { ko: '샴페인 골드 인덱스가 돋보이는 드레스 워치 감성의 아날로그.', en: 'A dress-watch analog accented with champagne gold indices.' } },
  { file: 'funky-dashboard', name: 'Funky Dashboard', cat: 'dashboard', glow: '#ff2d6f',
    desc: { ko: '네온 컬러로 배터리, 걸음 수, 심박을 경쾌하게 보여주는 대시보드.', en: 'A lively dashboard showing battery, steps and heart rate in neon colors.' } },
  { file: 'outdoor-digital', name: 'Outdoor Digital', cat: 'digital', glow: '#ff6a00',
    desc: { ko: '거친 텍스처의 빅 디지트, 아웃도어 활동을 위한 고가독성 디자인.', en: 'Big, rugged-textured digits — a highly legible design for the outdoors.' } },
  { file: '3d-ghost', name: '3D Ghost', cat: 'fun', glow: '#8a90ff',
    desc: { ko: '귀여운 3D 유령 캐릭터가 함께하는 위트 있는 와치페이스.', en: 'A witty watch face with a cute 3D ghost character.' } },
  { file: 'bold-dashboard', name: 'Bold Dashboard', cat: 'dashboard', glow: '#e8ecf0',
    desc: { ko: '플립 시계처럼 큼직한 날짜와 미니 아날로그를 조합한 대시보드.', en: 'A big flip-clock-style date paired with a mini analog dial.' } },
  { file: 'bubble-gum', name: 'Bubble Gum', cat: 'fun', glow: '#f2e24a',
    desc: { ko: '스마일과 버블 타이포로 하루를 밝게 시작하는 캐주얼 페이스.', en: 'Smileys and bubble type to start your day on a bright note.' } },
  { file: 'cyfi', name: 'CyFi', cat: 'digital', glow: '#9fe8b0',
    desc: { ko: '레트로 LCD 세그먼트 폰트로 완성한 클래식 디지털.', en: 'Classic digital finished in a retro LCD segment font.' } },
  { file: 'digit-moonphase', name: 'Digit Moonphase', cat: 'digital', glow: '#ffd400',
    desc: { ko: '달의 위상과 함께 시·분을 대비 컬러로 표현한 디지털.', en: 'Hours and minutes in contrasting colors, together with the moon phase.' } },
  { file: 'layered-typo', name: 'Layered Typo', cat: 'digital', glow: '#e6ff1e',
    desc: { ko: '겹겹이 쌓인 네온 타이포그래피로 시간을 그래픽처럼.', en: 'Layered neon typography that turns time into graphics.' } },
  { file: 'modern-farmer', name: 'Modern Farmer', cat: 'analog', glow: '#a6b0bc',
    desc: { ko: '24시간 인덱스와 날짜창을 갖춘 담백한 필드 워치.', en: 'A clean field watch with 24-hour indices and a date window.' } },
  { file: 'playground', name: 'Playground', cat: 'fun', glow: '#ff5b5b',
    desc: { ko: '캐릭터 스티커가 가득한 놀이터 같은 와치페이스.', en: 'A playground of a watch face, full of character stickers.' } },
  { file: 'simple-dashboard', name: 'Simple Dashboard', cat: 'dashboard', glow: '#ff4a2a',
    desc: { ko: '아날로그, 날짜, 걸음 수를 세 개의 블록으로 깔끔하게.', en: 'Analog time, date and steps, neatly arranged in three blocks.' } },
  { file: 'ultimate-dashboard_cn', name: 'Ultimate Dashboard', cat: 'dashboard', glow: '#3fa9ff',
    desc: { ko: '배터리·걸음·심박 링 게이지를 모두 담은 올인원 대시보드.', en: 'An all-in-one dashboard with ring gauges for battery, steps and heart rate.' } },
];

// ===== 히어로 슬라이더 =====
(function hero() {
  const root = document.querySelector('.hero');
  const track = root.querySelector('.hero__track');
  const dots = root.querySelector('.hero__dots');
  const DURATION = 5000;   // 슬라이드 한 장이 보이는 시간 (ms)
  let index = 0, timer = null, remaining = DURATION, startedAt = 0;

  SLIDES.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = `slide slide--${s.align}${s.upper ? ' slide--upper' : ''}${s.narrow ? ' slide--narrow' : ''}`;
    el.setAttribute('role', 'group');
    if (s.color) el.style.setProperty('--slide-accent', s.color);
    if (s.descMax) el.style.setProperty('--desc-max', s.descMax + 'px');   // 시계를 피하려고 설명 폭을 줄인 슬라이드
    el.setAttribute('aria-roledescription', 'slide');
    el.setAttribute('aria-label', `${i + 1} / ${SLIDES.length}`);
    el.innerHTML = `
      <img class="slide__photo" src="assets/hero/${s.img}.webp" decoding="async" alt="" style="--fx:${s.focus}%;--fy:${s.focusY ?? 35}%" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      <div class="slide__copy"><div class="container"><div class="inner">
        <span class="slide__tag">${s.tag}</span>
        <${i ? 'h2' : 'h1'} class="slide__title"></${i ? 'h2' : 'h1'}>
        <p class="slide__desc"></p>
        <div class="slide__actions">
          <a class="btn btn--primary btn--lg" href="#collection" data-i18n="hero.view"></a>
          <a class="btn btn--ghost btn--lg" href="#how" data-i18n="hero.how"></a>
        </div>
      </div></div></div>`;
    track.appendChild(el);

    const d = document.createElement('button');
    d.setAttribute('role', 'tab');
    d.addEventListener('click', () => go(i));
    dots.appendChild(d);
  });
  const slides = track.children;

  // 언어가 바뀌면 문구만 갈아끼움 (슬라이드 위치·타이머는 그대로)
  langListeners.push(() => {
    SLIDES.forEach((s, i) => {
      slides[i].querySelector('.slide__title').innerHTML = s.title[lang];
      slides[i].querySelector('.slide__desc').innerHTML = s.desc[lang];
      dots.children[i].setAttribute('aria-label', t('a11y.dot')(i + 1, s.tag));
    });
  });

  function go(i) {
    index = (i + SLIDES.length) % SLIDES.length;
    [...slides].forEach((el, k) => {
      el.classList.toggle('is-active', k === index);
      el.setAttribute('aria-hidden', k !== index);
      el.querySelectorAll('a').forEach(a => a.tabIndex = k === index ? 0 : -1);
    });
    [...dots.children].forEach((d, k) => d.setAttribute('aria-selected', k === index));
    restart();
  }

  function restart() {
    clearTimeout(timer);
    remaining = DURATION;
    schedule();
  }
  function schedule() { startedAt = Date.now(); timer = setTimeout(() => go(index + 1), remaining); }

  // 마우스를 올리면 일시정지
  root.addEventListener('mouseenter', () => { clearTimeout(timer); remaining -= Date.now() - startedAt; });
  root.addEventListener('mouseleave', schedule);

  root.querySelector('.hero__arrow--prev').addEventListener('click', () => go(index - 1));
  root.querySelector('.hero__arrow--next').addEventListener('click', () => go(index + 1));
  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, dialog[open]')) return;
    const r = root.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    if (e.key === 'ArrowLeft') go(index - 1);
    if (e.key === 'ArrowRight') go(index + 1);
  });

  // 모바일 스와이프
  let x0 = null;
  root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  go(0);

  // 원본 PNG가 커서(장당 약 4MB) 슬라이드가 넘어갈 때 검은 화면이 보이지 않도록,
  // 첫 화면이 뜬 뒤 나머지 사진을 미리 받아 디코딩해 둔다.
  addEventListener('load', () => {
    [...slides].forEach(el => {
      el.querySelectorAll('img').forEach(img => {   // 선명한 사진 + 흐린 배경 (같은 파일이라 한 번만 받음)
        img.loading = 'eager';
        if (img.decode) img.decode().catch(() => {});
      });
    });
  });
})();

// ===== 컬렉션 그리드 =====
(function grid() {
  const list = document.getElementById('grid');
  list.innerHTML = WATCHES.map((w, i) => `
    <li class="card" data-cat="${w.cat}" style="--glow:${w.glow}">
      <button type="button" data-i="${i}">
        ${w.badge ? `<span class="badge">${w.badge}</span>` : ''}
        <div class="card__media"><img src="assets/watches/${w.file}.webp" alt="" loading="lazy" width="934" height="1500"></div>
        <div class="card__info">
          <div><p class="card__name">${w.name}</p><p class="card__cat"></p></div>
          <span class="card__go" aria-hidden="true">→</span>
        </div>
      </button>
    </li>`).join('');

  document.querySelector('.filters').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    document.querySelectorAll('.chip').forEach(c => c.classList.toggle('is-active', c === chip));
    const f = chip.dataset.filter;
    list.querySelectorAll('.card').forEach(c => { c.hidden = f !== 'all' && c.dataset.cat !== f; });
  });

  const modal = document.getElementById('modal');
  let current = null;   // 모달에 띄운 와치페이스 (언어 전환 시 다시 채우기 위해)
  function fillModal() {
    const w = WATCHES[current];
    modal.querySelector('img').src = `assets/watches/${w.file}.webp`;
    modal.querySelector('img').alt = t('a11y.face')(w.name);
    modal.querySelector('.eyebrow').textContent = t('cat.' + w.cat).toUpperCase();
    modal.querySelector('h3').textContent = w.name;
    modal.querySelector('.modal__desc').textContent = w.desc[lang];
  }
  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    current = +b.dataset.i;
    fillModal();
    modal.showModal();
  });
  modal.querySelector('.modal__close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  langListeners.push(() => {
    list.querySelectorAll('.card').forEach((li, i) => {
      const w = WATCHES[i];
      li.querySelector('button').setAttribute('aria-label', t('a11y.card')(w.name));
      li.querySelector('img').alt = t('a11y.face')(w.name);
      li.querySelector('.card__cat').textContent = t('cat.' + w.cat);
    });
    if (current !== null) fillModal();
  });
})();

// ===== 언어 전환 (KR ↔ EN) =====
function applyLang() {
  document.documentElement.lang = lang;
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]').content = t('meta.desc');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    el.dataset.i18nAttr.split(';').forEach(pair => {
      const [attr, key] = pair.split(':');
      el.setAttribute(attr, t(key));
    });
  });
  langListeners.forEach(fn => fn());
  // 버튼에는 '바꿀 언어'를 표시: 영어 화면 → KR, 한국어 화면 → EN
  const btn = document.querySelector('.lang-btn');
  btn.querySelector('.lang-btn__label').textContent = lang === 'en' ? 'KR' : 'EN';
  btn.setAttribute('aria-label', t('lang.switch'));
}
document.querySelector('.lang-btn').addEventListener('click', () => {
  lang = lang === 'en' ? 'ko' : 'en';
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  applyLang();
});
applyLang();

// ===== 헤더: 히어로 위에선 투명, 히어로를 지나면 어두운 배경 =====
(function headerOnScroll() {
  const header = document.querySelector('.header');
  const hero = document.querySelector('.hero');
  // 조금이라도 스크롤하면 블랙 배경, 맨 위로 돌아오면 반투명 그라데이션
  const update = () => header.classList.toggle('is-scrolled', scrollY > 0);
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

// ===== 로고를 누르면 히어로(맨 위)로 부드럽게 이동 =====
document.querySelectorAll('.brand').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  scrollTo({ top: 0, behavior: 'smooth' });
  history.replaceState(null, '', location.pathname);
}));

// ===== 모바일 메뉴 =====
const menuBtn = document.querySelector('.menu-btn');
menuBtn.addEventListener('click', () => {
  const open = document.querySelector('.header').classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
  document.querySelector('.header').classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', false);
}));
