/* ═══════════════════════════════════════════════
   SCROLL PROGRESS BAR
═══════════════════════════════════════════════ */
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';
}, { passive: true });

/* ═══════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════ */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ═══════════════════════════════════════════════
   TYPING EFFECT
═══════════════════════════════════════════════ */
const typingTexts = [
  'CS Engineering Student',
  'Aspiring Software Developer',
  'AWS Cloud Enthusiast',
  'AI & ML Explorer',
  'Python Developer',
];
let typingIndex = 0, charIndex = 0, isDeleting = false, isPaused = false;
const typedEl = document.getElementById('typed-text');

function typeLoop() {
  const current = typingTexts[typingIndex];

  if (isPaused) {
    setTimeout(() => { isPaused = false; isDeleting = true; typeLoop(); }, 2000);
    return;
  }

  if (!isDeleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) { isPaused = true; setTimeout(typeLoop, 0); return; }
    setTimeout(typeLoop, 80);
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      typingIndex = (typingIndex + 1) % typingTexts.length;
    }
    setTimeout(typeLoop, charIndex === 0 ? 300 : 45);
  }
}
setTimeout(typeLoop, 800);

/* ═══════════════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '-60px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ═══════════════════════════════════════════════
   SKILL BARS — animate on scroll
═══════════════════════════════════════════════ */
const skillBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      skillBarObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills-bars');
if (skillsSection) skillBarObserver.observe(skillsSection);

/* ═══════════════════════════════════════════════
   PROJECT MODAL
═══════════════════════════════════════════════ */
const projects = {
  chatbot: {
    icon: '🤖',
    title: 'AI Customer Support Chatbot',
    duration: '⏱ 2 months',
    team: '👥 Team of 2',
    overview: 'Built a production-ready AI chatbot that automatically resolves customer queries by learning from historical support tickets and FAQs.',
    features: [
      'Natural Language Processing for intent classification',
      'Trained on real customer support data for high accuracy',
      'Connected to MySQL database for data persistence',
      'Backend API integration for real-time responses',
      'Handles multiple user sessions simultaneously',
      'Fallback to human agent support system',
    ],
    tech: ['Python', 'NLTK', 'scikit-learn', 'MySQL', 'Flask', 'REST API'],
    impact: 'Reduced average query resolution time by approximately 60% and handled repetitive queries automatically, freeing up human agents for complex issues.',
  },
};

const modalOverlay = document.getElementById('modal-overlay');
const modalBody = document.getElementById('modal-body');
const modalTitle = document.getElementById('modal-title');
const modalIcon = document.getElementById('modal-icon');
const modalDuration = document.getElementById('modal-duration');
const modalTeam = document.getElementById('modal-team');

function openModal(key) {
  const p = projects[key];
  if (!p) return;

  modalIcon.textContent = p.icon;
  modalTitle.textContent = p.title;
  modalDuration.textContent = p.duration;
  modalTeam.textContent = p.team;

  modalBody.innerHTML = `
    <section>
      <h4>Overview</h4>
      <p>${p.overview}</p>
    </section>
    <section>
      <h4>Key Features</h4>
      <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
    </section>
    <section>
      <h4>Tech Stack</h4>
      <div class="modal-tech-tags">${p.tech.map(t => `<span class="modal-tech-tag">${t}</span>`).join('')}</div>
    </section>
    <section>
      <h4>Impact</h4>
      <div class="modal-impact"><p>${p.impact}</p></div>
    </section>
    <div class="modal-btns">
      <button class="modal-btn modal-btn-outline" onclick="closeModal()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
        GitHub (Coming Soon)
      </button>
      <button class="modal-btn modal-btn-primary">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        Live Demo
      </button>
    </div>
  `;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ═══════════════════════════════════════════════
   CONTACT FORM
═══════════════════════════════════════════════ */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.innerHTML = `
    <svg class="spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 12a9 9 0 11-6.219-8.56"/>
    </svg>
    Sending...
  `;

  // Simulate send delay (replace with real fetch/emailjs integration)
  setTimeout(() => {
    contactForm.style.display = 'none';
    formSuccess.style.display = 'flex';
  }, 1500);
});

function resetForm() {
  contactForm.reset();
  contactForm.style.display = 'block';
  formSuccess.style.display = 'none';
  submitBtn.disabled = false;
  submitBtn.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
    Send Message
  `;
}

// Spinner keyframe (injected once)
const style = document.createElement('style');
style.textContent = `@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} } .spin { animation: spin .8s linear infinite; }`;
document.head.appendChild(style);

/* ═══════════════════════════════════════════════
   PARALLAX — subtle bg blob drift on mouse move
═══════════════════════════════════════════════ */
const blob1 = document.querySelector('.blob-1');
const blob2 = document.querySelector('.blob-2');

document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  if (blob1) blob1.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
  if (blob2) blob2.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
}, { passive: true });

/* ═══════════════════════════════════════════════
   ACTIVE NAV LINK on scroll
═══════════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === `#${entry.target.id}`) {
          a.style.color = '#3b82f6';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ═══════════════════════════════════════════════
   FLOATING BADGES — stagger on load
═══════════════════════════════════════════════ */
document.querySelectorAll('.floating-badge').forEach((badge, i) => {
  badge.style.opacity = '0';
  badge.style.transform = 'scale(.8)';
  badge.style.transition = `opacity .5s ease ${.8 + i * .15}s, transform .5s ease ${.8 + i * .15}s`;
  setTimeout(() => {
    badge.style.opacity = '1';
    badge.style.transform = 'scale(1)';
  }, 100);
});

/* ═══════════════════════════════════════════════
   HERO TEXT — staggered entrance
═══════════════════════════════════════════════ */
window.addEventListener('load', () => {
  document.querySelectorAll('.hero-content .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 120);
  });
  // Trigger hero visual reveal
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    setTimeout(() => heroVisual.classList.add('visible'), 400);
  }
});
