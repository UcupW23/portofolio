/* ============================================================
   ANIME PORTFOLIO - JAVASCRIPT
   Handles: Typing animation, scroll effects, particles,
            navigation, and animal interactions.
   ============================================================ */


/* ============================
   1. INITIALIZATION
   ============================ */
document.addEventListener('DOMContentLoaded', () => {
    initTypingAnimation();
    initNavigation();
    initScrollReveal();
    initSakuraPetals();
    initSparkles();
    initSmoothScroll();
    initThemeToggle();
});


/* ============================
   2. TYPING ANIMATION
   ============================ */
function initTypingAnimation() {
    const typingEl = document.getElementById('typing-text');
    const cursorEl = document.getElementById('cursor');
    if (!typingEl) return;

    const words = ['Yusuf Adi Putra', 'Mahasiswa ✨', 'Pekerja Keras 💪', 'Gamer 🎮'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    /* Speed settings (ms) */
    const TYPING_SPEED   = 100;
    const DELETING_SPEED = 60;
    const PAUSE_AFTER    = 2000;
    const PAUSE_BEFORE   = 500;

    function type() {
        const currentWord = words[wordIndex];

        if (!isDeleting) {
            /* --- Typing forward --- */
            typingEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentWord.length) {
                /* Finished typing, pause then delete */
                isDeleting = true;
                setTimeout(type, PAUSE_AFTER);
                return;
            }
            setTimeout(type, TYPING_SPEED);

        } else {
            /* --- Deleting backward --- */
            typingEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                /* Finished deleting, move to next word */
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(type, PAUSE_BEFORE);
                return;
            }
            setTimeout(type, DELETING_SPEED);
        }
    }

    /* Start after a short delay */
    setTimeout(type, 1000);
}


/* ============================
   3. NAVIGATION
   ============================ */
function initNavigation() {
    const navbar    = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks  = document.getElementById('nav-links');
    const links     = document.querySelectorAll('.nav-link');

    /* --- Scroll effect: add .scrolled class --- */
    function handleNavScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll(); /* Initial check */

    /* --- Mobile toggle --- */
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        /* Close menu when a link is clicked */
        links.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Active link is now handled statically in HTML for multi-page layout
}


/* ============================
   4. SCROLL REVEAL
   ============================ */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    /* Use Intersection Observer for performance */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                /* Stagger the animation slightly for each element */
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 100);

                /* Stop observing once revealed */
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}


/* ============================
   5. SAKURA PETALS
   ============================ */
function initSakuraPetals() {
    const container = document.getElementById('sakura-container');
    if (!container) return;

    const MAX_PETALS = 20;

    function createPetal() {
        /* Don't create too many petals at once */
        if (container.children.length >= MAX_PETALS) return;

        const petal = document.createElement('div');
        petal.classList.add('sakura-petal');

        /* Random position and size */
        const startX  = Math.random() * window.innerWidth;
        const size    = 8 + Math.random() * 10;
        const duration = 6 + Math.random() * 8;
        const delay   = Math.random() * 2;

        petal.style.left              = startX + 'px';
        petal.style.width             = size + 'px';
        petal.style.height            = size + 'px';
        petal.style.animationDuration = duration + 's';
        petal.style.animationDelay    = delay + 's';

        /* Random hue shift for variety */
        const hueRotate = Math.random() * 30 - 15;
        petal.style.filter = `hue-rotate(${hueRotate}deg)`;

        container.appendChild(petal);

        /* Remove petal after animation ends */
        setTimeout(() => {
            if (petal.parentNode) {
                petal.parentNode.removeChild(petal);
            }
        }, (duration + delay) * 1000);
    }

    /* Create petals periodically */
    setInterval(createPetal, 800);

    /* Initial batch */
    for (let i = 0; i < 8; i++) {
        setTimeout(createPetal, i * 300);
    }
}


/* ============================
   6. SPARKLE EFFECTS
   ============================ */
function initSparkles() {
    const container = document.getElementById('sparkle-container');
    if (!container) return;

    const MAX_SPARKLES = 12;

    function createSparkle() {
        if (container.children.length >= MAX_SPARKLES) return;

        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle-star');

        /* Random position */
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const size = 3 + Math.random() * 5;

        sparkle.style.left   = x + 'px';
        sparkle.style.top    = y + 'px';
        sparkle.style.width  = size + 'px';
        sparkle.style.height = size + 'px';

        /* Random color from accent palette */
        const colors = ['#FFE66D', '#FFB7C5', '#A8E6CF', '#C5B9F2', '#FFFFFF'];
        const color  = colors[Math.floor(Math.random() * colors.length)];
        sparkle.style.background = color;
        sparkle.style.boxShadow  = `0 0 6px ${color}, 0 0 12px ${color}40`;

        container.appendChild(sparkle);

        /* Remove after animation */
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }

    /* Create sparkles periodically */
    setInterval(createSparkle, 500);

    /* Initial batch */
    for (let i = 0; i < 5; i++) {
        setTimeout(createSparkle, i * 200);
    }
}


/* ============================
   7. SMOOTH SCROLL (REMOVED)
   ============================ */
function initSmoothScroll() {
    // Removed because we are using multiple pages now.
}


/* ============================
   8. THEME TOGGLE (DAY/NIGHT)
   ============================ */
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    function setTheme(theme) {
        if (theme === 'dark') {
            htmlElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            htmlElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }
    }

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        setTheme('dark');
    } else {
        setTheme('light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            if (currentTheme === 'dark') {
                setTheme('light');
            } else {
                setTheme('dark');
            }
        });
    }
}
