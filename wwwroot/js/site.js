// ============================================================================
// TALENTSCREEN — Modern Interactive Client Script
// Scroll-reveal animations, counter animations, navbar effects, demo autofill
// ============================================================================

document.addEventListener("DOMContentLoaded", function () {
    // Initialize all modules
    initScrollReveal();
    initNavbarScroll();
    initMobileNavClose();
    initDemoLoginAutofill();
    initBackToTop();
    initCounterAnimation();
    initCardTilt();
    initPageTransition();
    initDemoFooterJump();
});

// ============================================================================
// 1. Scroll-Reveal Animation System
// ============================================================================
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!reveals.length) return;

    // Check if user prefers reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        reveals.forEach(el => {
            el.classList.add('revealed');
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        }
    );

    reveals.forEach(el => observer.observe(el));
}

// ============================================================================
// 2. Navbar Scroll Effect (shrink on scroll)
// ============================================================================
function initNavbarScroll() {
    const navbar = document.querySelector('.rcss-navbar');
    if (!navbar) return;

    let ticking = false;

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 60) {
                    navbar.style.paddingTop = '0.35rem';
                    navbar.style.paddingBottom = '0.35rem';
                    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
                } else {
                    navbar.style.paddingTop = '';
                    navbar.style.paddingBottom = '';
                    navbar.style.boxShadow = '';
                }
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
}

// ============================================================================
// 3. Auto-Close Mobile Nav
// ============================================================================
function initMobileNavClose() {
    const navbarCollapse = document.getElementById("mainNavbar");
    if (!navbarCollapse || typeof bootstrap === "undefined") return;

    const navLinks = navbarCollapse.querySelectorAll(".nav-link:not(.dropdown-toggle), .rcss-user-pill");
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (window.innerWidth < 992 && navbarCollapse.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });
}

// ============================================================================
// 4. Demo Credentials Autofill
// ============================================================================
function initDemoLoginAutofill() {
    const hrBtn = document.getElementById("btn-autofill-hr");
    const candBtn = document.getElementById("btn-autofill-candidate");
    const oneClickBtn = document.getElementById("btn-one-click-demo");
    const emailInput = document.getElementById("Input_Email");
    const passInput = document.getElementById("Input_Password");
    const feedback = document.getElementById("demo-autofill-feedback");

    if (!emailInput || !passInput) return;

    function populate(email, password, roleLabel) {
        emailInput.value = email;
        passInput.value = password;

        emailInput.dispatchEvent(new Event("input", { bubbles: true }));
        emailInput.dispatchEvent(new Event("change", { bubbles: true }));
        passInput.dispatchEvent(new Event("input", { bubbles: true }));
        passInput.dispatchEvent(new Event("change", { bubbles: true }));

        emailInput.classList.remove("is-invalid");
        passInput.classList.remove("is-invalid");

        // Add a brief highlight animation to the populated fields
        [emailInput, passInput].forEach(input => {
            input.style.transition = 'all 0.3s ease';
            input.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.2)';
            input.style.borderColor = '#6366f1';
            setTimeout(() => {
                input.style.boxShadow = '';
                input.style.borderColor = '';
            }, 1200);
        });

        if (feedback) {
            feedback.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i> ${roleLabel} demo credentials populated. Click <strong>Sign In to Portal</strong> below.`;
            feedback.className = "alert alert-success py-1.5 px-2.5 small mb-2.5 animate-enter text-center";
            feedback.classList.remove("d-none");
        }
    }

    if (oneClickBtn) {
        oneClickBtn.addEventListener("click", function () {
            if (emailInput.value === "rifat@gmail.com") {
                populate("rifatcandidate@gmail.com", "Cd@1234", "Candidate");
            } else {
                populate("rifat@gmail.com", "Hr@123456", "HR Manager");
            }
        });
    }

    if (hrBtn) {
        hrBtn.addEventListener("click", function () {
            populate("rifat@gmail.com", "Hr@123456", "HR Manager");
        });
    }

    if (candBtn) {
        candBtn.addEventListener("click", function () {
            populate("rifatcandidate@gmail.com", "Cd@1234", "Candidate");
        });
    }
}

// ============================================================================
// 5. Sticky Back to Top Button
// ============================================================================
function initBackToTop() {
    const btn = document.getElementById("rcssBackToTop");
    if (!btn) return;

    let ticking = false;

    function handleScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                if (window.scrollY > 300) {
                    btn.classList.add("visible");
                } else {
                    btn.classList.remove("visible");
                }
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    btn.addEventListener("click", function () {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    });
}

// ============================================================================
// 6. Counter Animation (animates stat-value numbers on scroll)
// ============================================================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-value, .counter-value');
    if (!counters.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach(el => {
        // Only animate if the content is a pure number
        const text = el.textContent.trim();
        if (/^\d+$/.test(text)) {
            el.dataset.target = parseInt(text, 10);
            el.textContent = '0';
            observer.observe(el);
        }
    });
}

function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target)) return;

    const duration = 1200;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target;
        }
    }

    requestAnimationFrame(update);
}

// ============================================================================
// 7. Subtle Card Tilt Effect (on hover, desktop only)
// ============================================================================
function initCardTilt() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ('ontouchstart' in window) return; // Skip on touch devices

    const cards = document.querySelectorAll('.stat-card, .landing-preview-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -3;
            const rotateY = (x - centerX) / centerX * 3;

            card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ============================================================================
// 8. Page Transition Effect
// ============================================================================
function initPageTransition() {
    // Fade in page content on load
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.body.style.opacity = '1';
        });
    });
}

// ============================================================================
// 9. Smooth Jump & Highlight to Footer Contact Section
// ============================================================================
function initDemoFooterJump() {
    const links = document.querySelectorAll('a[href="#demo-contact-footer"]');
    const footer = document.getElementById('demo-contact-footer');
    if (!links.length || !footer) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            footer.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'end'
            });
            footer.classList.remove('ts-footer-highlight');
            void footer.offsetWidth; // trigger reflow for animation replay
            footer.classList.add('ts-footer-highlight');
            footer.focus({ preventScroll: true });
        });
    });
}
