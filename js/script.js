/* ============================================================
   ІЛИЯС ЖАНСҮГІРОВ САЙТЫ — script.js
   Features: dark mode, mobile menu, back-to-top,
             modal, slider, works filter, form validation
   ============================================================ */

// -------- DARK / LIGHT MODE --------
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

function applyTheme(dark) {
  if (dark) {
    body.classList.add('dark');
    if (themeToggle) themeToggle.textContent = '☀️';
  } else {
    body.classList.remove('dark');
    if (themeToggle) themeToggle.textContent = '🌙';
  }
}

(function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved === 'dark' || (!saved && prefersDark));
})();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = body.classList.contains('dark');
    applyTheme(!isDark);
    localStorage.setItem('theme', !isDark ? 'dark' : 'light');
  });
}

// -------- MOBILE MENU --------
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-label', open ? 'Мәзірді жабу' : 'Мәзірді ашу');
  });
  // Close on nav link click (mobile)
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.classList.remove('open');
    });
  });
}

// -------- BACK TO TOP --------
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (backToTop) {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// -------- MODAL (index.html work cards) --------
const workData = {
  kulager: {
    title: '«Құлагер» поэмасы (1936)',
    content: `
      <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:1rem;">Поэма · Ілияс Жансүгіров</p>
      <p>«Құлагер» — Ілияс Жансүгіровтің ең атақты туындысы. Поэма атақты ақын Ақан серінің жүлделі жылқысы Құлагердің жоғалуын суреттейді.</p>
      <br/>
      <p>Шығарма тек ат туралы ғана емес — ол халықтың рухы мен азаттығының символы. Лиризмі мен трагедиялық пафосы жағынан қазақ поэзиясының шыңы деп саналады.</p>
      <br/>
      <blockquote style="border-left:3px solid var(--accent);padding-left:1rem;font-style:italic;color:var(--text-muted);">
        «Ат жоқ па екен Құлагердей дүниеде,<br/>
        Ер жоқ па екен Ақансердей күниеде?»
      </blockquote>
    `
  },
  dala: {
    title: '«Дала» поэмасы (1930)',
    content: `
      <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:1rem;">Поэма · Ілияс Жансүгіров</p>
      <p>«Дала» — қазақ жерінің мадақтауы. Байтақ даланың сұлулығын, жел мен аспанды, ат тұяғының дыбысын жырлайтын лирикалық поэма.</p>
      <br/>
      <p>Поэмада адам мен табиғаттың бірлігі, тіршіліктің мәні терең философиялық тұрғыдан зерделенген.</p>
      <br/>
      <blockquote style="border-left:3px solid var(--accent);padding-left:1rem;font-style:italic;color:var(--text-muted);">
        «Дала — менің анам, жел — менің сырласым»
      </blockquote>
    `
  },
  'kүй': {
    title: '«Күй» поэмасы (1928)',
    content: `
      <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:1rem;">Поэма · Ілияс Жансүгіров</p>
      <p>«Күй» — домбыра күйінің сырын ашатын, қазақтың музыкалық рухын жырлайтын поэтикалық туынды. Бұл поэма жазылған кезде ақынның шығармашылығы өркендей бастаған еді.</p>
      <br/>
      <p>Жансүгіров музыка мен поэзияның тоғысар жерінде тұрып, домбыра дыбысын сөзбен суреттейді — бұл сирек кездесетін шеберліктің белгісі.</p>
    `
  },
  prose: {
    title: 'Прозалық туындылар (1925–1937)',
    content: `
      <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:1rem;">Проза · Ілияс Жансүгіров</p>
      <p>Жансүгіров прозада да терең із қалдырды. Оның әңгімелері мен очерктері халықтың тұрмысын, жаңа дәуір адамдарын реалистік тұрғыдан суреттейді.</p>
      <br/>
      <p>«Жат елде» сияқты шығармаларда өзгенің жерінде жүрген қазақтың мұңы мен күрескер рухы бейнеленген.</p>
    `
  }
};

function openModal(key) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  if (!overlay || !content || !workData[key]) return;

  const d = workData[key];
  content.innerHTML = `
    <h2 style="font-family:var(--font-display);margin-bottom:1rem;font-size:1.25rem;">${d.title}</h2>
    ${d.content}
  `;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeGalleryModal(); }
});

// -------- GALLERY MODAL --------
const galleryItems = [
  { label: 'Ілияс Жансүгіров, 1930-жылдар', desc: 'Ақынның мұрағаттық суреті' },
  { label: 'Жетісу өңірі', desc: 'Жансүгіровтің туған жерінің табиғаты' },
  { label: '«Құлагер» кітабы', desc: '1936 жылғы алғашқы басылым' },
  { label: 'Қазақ даласы', desc: 'Жансүгіров жырлаған кең байтақ дала' },
  { label: 'Мұрағат материалдары', desc: 'Ақынға қатысты тарихи деректер' },
  { label: 'Ескерткіш', desc: 'Алматыдағы Жансүгіровке арналған ескерткіш' }
];

function openGalleryModal(idx) {
  const overlay = document.getElementById('galleryModalOverlay');
  const content = document.getElementById('galleryModalContent');
  if (!overlay || !content) return;

  const item = galleryItems[idx];
  content.innerHTML = `
    <h3 style="font-family:var(--font-display);margin-bottom:0.5rem;">${item.label}</h3>
    <p style="color:var(--text-muted);font-size:0.88rem;">${item.desc}</p>
    <p style="margin-top:1rem;font-size:0.82rem;color:var(--text-muted);">
      Нақты суретті Wikipedia немесе ұлттық мұрағаттан алуға болады.
    </p>
  `;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
  const overlay = document.getElementById('galleryModalOverlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// -------- SLIDER (gallery.html) --------
let currentSlide = 0;
const totalSlides = 4;

function buildDots() {
  const dots = document.getElementById('sliderDots');
  if (!dots) return;
  dots.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dots.appendChild(dot);
  }
}

function goToSlide(n) {
  currentSlide = (n + totalSlides) % totalSlides;
  const track = document.getElementById('sliderTrack');
  if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

buildDots();

// Auto-advance slider
let sliderInterval = setInterval(nextSlide, 5000);
const sliderContainer = document.querySelector('.slider-container');
if (sliderContainer) {
  sliderContainer.addEventListener('mouseenter', () => clearInterval(sliderInterval));
  sliderContainer.addEventListener('mouseleave', () => {
    sliderInterval = setInterval(nextSlide, 5000);
  });
}

// -------- WORKS FILTER (works.html) --------
function filterWorks(category) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  document.querySelectorAll('.wg-card').forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });

  // Also handle featured work
  const featured = document.querySelector('.work-featured');
  if (featured) {
    featured.style.display = (category === 'all' || category === 'poem') ? '' : 'none';
  }
}

// -------- FORM VALIDATION (contact.html) --------
function submitForm() {
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  let valid = true;

  function setError(fieldId, errorId, msg) {
    const field = document.getElementById(fieldId);
    const err = document.getElementById(errorId);
    if (!field || !err) return;
    if (msg) {
      field.style.borderColor = '#c0392b';
      err.textContent = msg;
      valid = false;
    } else {
      field.style.borderColor = '';
      err.textContent = '';
    }
  }

  setError('name', 'nameError', (!name || name.value.trim().length < 2) ? 'Атыңызды енгізіңіз (кем дегенде 2 әріп)' : '');
  setError('email', 'emailError', (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) ? 'Дұрыс email енгізіңіз' : '');
  setError('message', 'messageError', (!message || message.value.trim().length < 10) ? 'Хабарламаңыз кем дегенде 10 таңба болуы керек' : '');

  if (valid) {
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  }
}

// -------- SMOOTH SCROLL for anchor links --------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
