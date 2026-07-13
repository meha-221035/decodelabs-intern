/* ═══════════════════════════════════════════════════
   SHAIK MEHANAZ PORTFOLIO — script.js
═══════════════════════════════════════════════════ */

/* ── THEME TOGGLE ───────────────────────────────── */
(function initTheme() {
    const saved = localStorage.getItem('sm-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
})();

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('sm-theme', next);
    updateThemeIcon(next);
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('themeIcon');
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

/* ── NAVIGATION ─────────────────────────────────── */
function navigate(sectionId) {
    // hide all sections
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

    // show target
    const target = document.getElementById('sec-' + sectionId);
    if (target) target.classList.add('active');

    // update header nav
    document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.toggle('active', a.dataset.section === sectionId);
    });

    // update sidebar nav
    document.querySelectorAll('.snav-link').forEach(a => {
        a.classList.toggle('active', a.dataset.section === sectionId);
    });

    // scroll main to top
    const mainEl = document.getElementById('mainContent');
    if (mainEl) mainEl.scrollTo({ top: 0, behavior: 'smooth' });

    // trigger skill bars on home
    if (sectionId === 'home') animateSkillBars();

    // close sidebar on mobile
    closeSidebar();
}

/* ── SIDEBAR ────────────────────────────────────── */
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const burger = document.getElementById('hamburger');
    const overlay = document.getElementById('overlay');
    const isOpen = sidebar.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    overlay.classList.toggle('show', isOpen);
}

function closeSidebar() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('hamburger')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('show');
}

/* ── BIND NAV LINKS ─────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    // Header nav
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            navigate(link.dataset.section);
        });
    });

    // Sidebar nav
    document.querySelectorAll('.snav-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            navigate(link.dataset.section);
        });
    });

    // initial animations
    animateSkillBars();
    startTypewriter();
});

/* ── SKILL BARS ─────────────────────────────────── */
function animateSkillBars() {
    const bars = document.querySelectorAll('.skill-fill');
    // small delay so CSS transition is visible
    setTimeout(() => {
        bars.forEach(bar => {
            bar.style.width = (bar.dataset.w || 0) + '%';
        });
    }, 100);
}

/* ── TYPEWRITER ─────────────────────────────────── */
const roles = [
    'Developer 👩‍💻',
    'AI Enthusiast 🤖',
    'Problem Solver 💡',
    'Civic Tech Builder 🌿',
    'B.Tech Student 🎓',
];

let roleIdx = 0;
let charIdx = 0;
let deleting = false;
let tyTimer = null;

function startTypewriter() {
    const el = document.getElementById('typewriter');
    if (!el) return;
    typeStep(el);
}

function typeStep(el) {
    const current = roles[roleIdx];

    if (!deleting) {
        el.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
            deleting = true;
            tyTimer = setTimeout(() => typeStep(el), 1800);
        } else {
            tyTimer = setTimeout(() => typeStep(el), 80);
        }
    } else {
        el.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            tyTimer = setTimeout(() => typeStep(el), 400);
        } else {
            tyTimer = setTimeout(() => typeStep(el), 45);
        }
    }
}

/* ── CONTACT FORM ───────────────────────────────── */
function submitForm(e) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const success = document.getElementById('formSuccess');

    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';

    // Simulate send (replace with real API call if needed)
    setTimeout(() => {
        document.getElementById('contactForm').reset();
        btn.style.display = 'none';
        success.style.display = 'flex';

        setTimeout(() => {
            success.style.display = 'none';
            btn.style.display = '';
            btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
            btn.disabled = false;
        }, 4500);
    }, 1200);
}

/* ── SCROLL REVEAL (main area) ──────────────────── */
function revealOnScroll() {
    const mainEl = document.getElementById('mainContent');
    if (!mainEl) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { root: mainEl, threshold: 0.12 });

    document.querySelectorAll(
        '.project-card, .cert-card, .stat-card, .highlight, .contact-card'
    ).forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', revealOnScroll);