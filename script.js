/* ============================================================
   script.js - Premium Dyslexia Advocacy Portfolio
   For Chifuniro Banda
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---------- PRELOADER ----------
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        if (preloader) {
            preloader.classList.add('hidden');
            // Remove after transition
            setTimeout(() => {
                if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
            }, 500);
        }
    });

    // ---------- THEME TOGGLE ----------
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const getCurrentTheme = () => htmlElement.getAttribute('data-theme') || 'dark';
    const saveTheme = (theme) => localStorage.setItem('portfolio-theme', theme);
    const loadTheme = () => localStorage.getItem('portfolio-theme') || 'dark';

    // Apply saved theme on load
    const savedTheme = loadTheme();
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = getCurrentTheme();
        const newTheme = current === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        saveTheme(newTheme);
    });

    // ---------- MOBILE MENU ----------
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileNavLinks = mobileNav ? mobileNav.querySelectorAll('.mobile-nav-link') : [];

    const openMobileMenu = () => {
        if (mobileNav) {
            mobileNav.classList.add('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'true');
            mobileMenuBtn.setAttribute('aria-label', 'Close menu');
            mobileNav.setAttribute('aria-hidden', 'false');
            // Trap focus in mobile nav? Basic: focus first link
            const firstLink = mobileNav.querySelector('a');
            if (firstLink) firstLink.focus();
        }
    };

    const closeMobileMenu = () => {
        if (mobileNav) {
            mobileNav.classList.remove('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenuBtn.setAttribute('aria-label', 'Open menu');
            mobileNav.setAttribute('aria-hidden', 'true');
            mobileMenuBtn.focus();
        }
    };

    mobileMenuBtn.addEventListener('click', () => {
        if (mobileNav.classList.contains('active')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    // Close mobile menu on link click
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close menu if pressing Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // ---------- HEADER SCROLL EFFECT & ACTIVE NAV LINK ----------
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = [];
    navLinks.forEach(link => {
        const targetId = link.getAttribute('href')?.substring(1);
        if (targetId) {
            const section = document.getElementById(targetId);
            if (section) sections.push({ link, section });
        }
    });

    // Also update mobile nav active
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const mobileSections = [];
    mobileLinks.forEach(link => {
        const targetId = link.getAttribute('href')?.substring(1);
        const section = document.getElementById(targetId);
        if (section) mobileSections.push({ link, section });
    });

    const updateActiveOnScroll = () => {
        const scrollY = window.scrollY;
        const headerHeight = header ? header.offsetHeight : 70;
        let currentSection = null;

        sections.forEach(({ link, section }) => {
            const sectionTop = section.offsetTop - headerHeight - 20;
            const sectionBottom = sectionTop + section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                currentSection = link;
            }
        });

        // If near bottom, highlight last section
        if (window.innerHeight + scrollY >= document.body.offsetHeight - 100) {
            const lastSection = sections[sections.length - 1];
            if (lastSection) currentSection = lastSection.link;
        }

        navLinks.forEach(link => link.classList.remove('active'));
        if (currentSection) currentSection.classList.add('active');

        // Mobile nav active (optional, we can mirror)
        mobileLinks.forEach(link => link.classList.remove('active'));
        if (currentSection) {
            const mobileLink = document.querySelector(`.mobile-nav-link[href="#${currentSection.getAttribute('href').substring(1)}"]`);
            if (mobileLink) mobileLink.classList.add('active');
        }

        // Header background change on scroll
        if (header) {
            if (scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    };

    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    updateActiveOnScroll(); // Initial check

    // ---------- BACK TO TOP BUTTON ----------
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---------- SCROLL REVEAL ANIMATIONS ----------
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserverOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // ---------- CONTACT FORM DEMO SUBMIT ----------
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (formFeedback) {
                formFeedback.textContent = 'Thank you for reaching out. This form is ready to connect to Formspree, EmailJS, Google Forms, or another email service.';
                formFeedback.style.color = 'var(--accent-secondary)';
            }
            // Optionally clear fields
            contactForm.reset();
            // Remove message after few seconds
            setTimeout(() => {
                if (formFeedback) formFeedback.textContent = '';
            }, 6000);
        });
    }

    // ---------- CURRENT YEAR AUTO UPDATE ----------
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ---------- SMOOTH SCROLL FOR ALL ANCHOR LINKS (already in CSS, but for any additional dynamic) ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = header ? header.offsetHeight + 10 : 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---------- KEYBOARD ACCESSIBILITY FOR MENU BUTTON ----------
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                mobileMenuBtn.click();
            }
        });
    }

}); // end DOMContentLoaded