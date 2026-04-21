
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    trail.style.left = e.clientX + 'px';
    trail.style.top  = e.clientY + 'px';
  }, 80);
});

document.querySelectorAll('a, button, .skill-card, .project-card, .contact-item, .hex, .tech-tag, .tag, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});


(function initMatrix() {
  const canvas = document.getElementById('matrixCanvas');
  const ctx    = canvas.getContext('2d');
  const chars  = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ0123456789ABCDEF</>{}[]';

  let W, H, cols, drops;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols  = Math.floor(W / 16);
    drops = Array(cols).fill(1);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0aff4f';
    ctx.font = '14px Share Tech Mono, monospace';
    drops.forEach((y, i) => {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * 16, y * 16);
      if (y * 16 > H && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }
  setInterval(draw, 60);
})();


const navbar = document.getElementById('navbar');
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 50);
  backTop.classList.toggle('visible', y > 400);
  highlightNavLink();
});

backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ─── ACTIVE NAV LINK ───────────────────────────────────── */
const navLinks = document.querySelectorAll('.nav-link');
const sections = ['hero', 'about', 'skills', 'projects', 'contact'];

function highlightNavLink() {
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.dataset.section === current);
  });
}
highlightNavLink();

/* ─── BURGER MENU ───────────────────────────────────────── */
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(l => {
  l.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ─── TYPING EFFECT ─────────────────────────────────────── */
const phrases = [
  'Front-End Developer',
  'UI / UX Designer',
  'Canva Expert',
  'CSS Animator',
  'JavaScript Coder',
  'Creative Builder',
];
let pi = 0, ci = 0, deleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const current = phrases[pi];
  if (!deleting) {
    typingEl.textContent = current.slice(0, ++ci);
    if (ci === current.length) { deleting = true; setTimeout(type, 1600); return; }
  } else {
    typingEl.textContent = current.slice(0, --ci);
    if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  }
  setTimeout(type, deleting ? 55 : 90);
}
type();

/* ─── COUNTER ANIMATION ─────────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = +el.dataset.target;
    let count = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count;
      if (count >= target) clearInterval(timer);
    }, 40);
  });
}
let countersStarted = false;

/* ─── SKILL BARS ────────────────────────────────────────── */
function animateSkillBars() {
  document.querySelectorAll('.skill-bar[data-width]').forEach(bar => {
    bar.style.width = bar.dataset.width + '%';
  });
}
let skillsDone = false;

/* ─── INTERSECTION OBSERVER ─────────────────────────────── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add('visible');

    if (entry.target.id === 'hero' && !countersStarted) {
      countersStarted = true;
      animateCounters();
    }
    if (entry.target.id === 'skills' && !skillsDone) {
      skillsDone = true;
      setTimeout(animateSkillBars, 400);
    }
  });
}, { threshold: 0.1 });

/* Observe sections */
document.querySelectorAll('section').forEach(s => observer.observe(s));

/* Observe reveal elements */
document.querySelectorAll('.skill-card, .project-card, .contact-item, .info-item, .about-tags, .tech-tags').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

/* ─── PROJECT FILTER ────────────────────────────────────── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filter = this.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? '' : 'none';
      if (match) {
        card.style.animation = 'fadeIn 0.4s ease';
      }
    });
  });
});

/* ─── MODAL SYSTEM ──────────────────────────────────────── */
const modalData = {
  project1: {
    title: 'Landing Page',
    category: 'WEB',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    desc: 'Современный лендинг с параллакс-эффектами, анимированными секциями и адаптивным дизайном. Оптимизирован для всех устройств и браузеров. Включает форму обратной связи и плавный скролл.'
  },
  project2: {
    title: 'Brand Identity',
    category: 'DESIGN',
    tech: ['Canva', 'Design', 'Typography'],
    desc: 'Полный фирменный стиль для технологического стартапа: логотип в нескольких вариантах, цветовая палитра, типографика, шаблоны визиток, презентаций и социальных сетей.'
  },
  project3: {
    title: 'Portfolio Site',
    category: 'WEB',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    desc: 'Персональный сайт-портфолио с анимированным меню, секцией навыков с прогресс-барами, галереей проектов с фильтрацией и рабочей формой обратной связи.'
  },
  project4: {
    title: 'Task Manager',
    category: 'APP',
    tech: ['JavaScript', 'LocalStorage', 'CSS3'],
    desc: 'Менеджер задач на чистом JavaScript. Функции: добавление, редактирование, удаление задач, установка приоритетов и дедлайнов, фильтрация по категориям, сохранение в LocalStorage.'
  },
  project5: {
    title: 'Social Media Kit',
    category: 'DESIGN',
    tech: ['Canva', 'Design', 'Branding'],
    desc: '50+ шаблонов для Instagram, TikTok и Telegram в едином фирменном стиле. Посты, сторис, обложки, анонсы — всё готово к использованию и легко редактируется.'
  },
  project6: {
    title: 'E-Commerce UI',
    category: 'WEB',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    desc: 'Полноценный интерфейс интернет-магазина: каталог с фильтрами и сортировкой, страница товара, корзина с обновлением в реальном времени, форма оформления заказа.'
  }
};

const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');

window.openModal = function(id) {
  const d = modalData[id];
  if (!d) return;
  modalContent.innerHTML = `
    <span style="font-family:var(--font-mono);font-size:.7rem;color:var(--green);letter-spacing:.2em;display:block;margin-bottom:.5rem;">${d.category}</span>
    <h3>${d.title}</h3>
    <div class="modal-tech">
      ${d.tech.map(t => `<span>${t}</span>`).join('')}
    </div>
    <p>${d.desc}</p>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:1.5rem;">
      <a href="#" class="btn btn-primary" style="font-size:.75rem;padding:.7rem 1.8rem;" onclick="closeModal();return false;">
        <span class="btn-text">CLOSE</span>
      </a>
    </div>
  `;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ─── CONTACT FORM ──────────────────────────────────────── */
window.submitForm = function(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');

  btn.disabled = true;
  btn.querySelector('.btn-text').textContent = 'SENDING...';

  /* Simulate async send */
  setTimeout(() => {
    btn.querySelector('.btn-text').textContent = 'SENT ✓';
    success.classList.add('show');
    document.getElementById('contactForm').reset();

    setTimeout(() => {
      btn.disabled = false;
      btn.querySelector('.btn-text').textContent = 'SEND MESSAGE';
      success.classList.remove('show');
    }, 4000);
  }, 1400);
};

/* ─── FOOTER YEAR ───────────────────────────────────────── */
document.getElementById('year').textContent = new Date().getFullYear();

/* ─── HOVER SOUND EFFECT (subtle visual feedback) ───────── */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.setProperty('--glow', '0 0 20px rgba(10,255,79,0.4)');
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.setProperty('--glow', 'none');
  });
});

/* ─── SMOOTH NAV CLICK ──────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── SKILL CARD TILT ───────────────────────────────────── */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ─── PROJECT CARD 3D TILT ───────────────────────────────── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ─── GLITCH ON LOGO CLICK ──────────────────────────────── */
document.querySelector('.nav-logo').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── ENTER ANIMATION ON LOAD ───────────────────────────── */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  setTimeout(() => { document.body.style.opacity = '1'; }, 50);
  animateCounters();
});

/* ─── CONSOLE EASTER EGG ────────────────────────────────── */
console.log(`
%c███████╗██████╗ ███████╗███████╗██████╗  ██████╗ ███╗   ███╗
%c██╔════╝██╔══██╗██╔════╝██╔════╝██╔══██╗██╔═══██╗████╗ ████║
%c█████╗  ██████╔╝█████╗  █████╗  ██║  ██║██║   ██║██╔████╔██║
%c██╔══╝  ██╔══██╗██╔══╝  ██╔══╝  ██║  ██║██║   ██║██║╚██╔╝██║
%c██║     ██║  ██║███████╗███████╗██████╔╝╚██████╔╝██║ ╚═╝ ██║
%c╚═╝     ╚═╝  ╚═╝╚══════╝╚══════╝╚═════╝  ╚═════╝ ╚═╝     ╚═╝
`,
'color:#0aff4f','color:#0aff4f','color:#0aff4f',
'color:#0aff4f','color:#0aff4f','color:#0aff4f'
);
console.log('%c👾 Built by FREEDOM | Front-End Developer', 'color:#0aff4f;font-size:14px;font-weight:bold');
console.log('%c📧 freedom@example.com | TG: @freedom', 'color:#5a7a5a;font-size:12px');
