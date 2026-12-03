/**
 * SANA Ali Portfolio - Main JavaScript
 * Modern, modular, performant implementation
 */

(function () {
    'use strict';

    // ============================================
    // UTILITIES
    // ============================================
    const $ = (selector, context = document) => context.querySelector(selector);
    const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

    const debounce = (fn, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn(...args), delay);
        };
    };

    const throttle = (fn, limit) => {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                fn(...args);
                inThrottle = true;
                setTimeout(() => (inThrottle = false), limit);
            }
        };
    };

    // ============================================
    // STATE MANAGEMENT
    // ============================================
    const state = {
        heroImageLoaded: false,
        photoCarouselIndex: 0,
        photoCarouselTimer: null,
        missionsOffset: 0,
        missionsTimer: null,
        isMobileMenuOpen: false,
        prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };

    // ============================================
    // DISABLE RIGHT-CLICK & CONTEXT MENU
    // ============================================
    function disableRightClick() {
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        }, { passive: false });

        // Also disable common keyboard shortcuts for dev tools / copy
        document.addEventListener('keydown', (e) => {
            // F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U, Ctrl+S
            if (e.key === 'F12' ||
                (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
                (e.ctrlKey && (e.key === 'u' || e.key === 's'))) {
                e.preventDefault();
                return false;
            }
        });
    }

    // ============================================
    // HERO SECTION
    // ============================================
    function initHero() {
        const heroImg = $('.hero-img');
        const heroInner = $('.hero-inner');

        // Trigger hero image load
        if (heroImg && heroImg.complete) {
            heroImg.classList.add('active');
            state.heroImageLoaded = true;
        } else if (heroImg) {
            heroImg.addEventListener('load', () => {
                heroImg.classList.add('active');
                state.heroImageLoaded = true;
            });
        }

        // Animate hero content
        if (heroInner) {
            // Use requestAnimationFrame for smooth start
            requestAnimationFrame(() => {
                setTimeout(() => heroInner.classList.add('visible'), 100);
            });
        }

        // Hero skills highlight animation
        initHeroSkills();
    }

    function initHeroSkills() {
        const skillItems = $$('.skill-item');
        if (skillItems.length === 0 || state.prefersReducedMotion) return;

        let index = 0;
        const highlight = () => {
            skillItems.forEach((item, i) => {
                item.classList.toggle('highlighted', i === index);
            });
            index = (index + 1) % skillItems.length;
        };

        // Start after hero animation
        setTimeout(() => {
            highlight();
            const interval = setInterval(highlight, 1800);
            // Store for potential cleanup
            window.heroSkillsInterval = interval;
        }, 1200);
    }

    // ============================================
    // ABOUT PHOTO CAROUSEL
    // ============================================
    function initPhotoCarousel() {
        const slides = $$('.photo-slide');
        const prevBtn = $('.photo-prev');
        const nextBtn = $('.photo-next');
        const carousel = $('.photo-carousel');

        if (slides.length === 0) return;

        // Use the existing og-image.jpeg for all slides since WhatsApp images were deleted
        // The HTML already references the og-image.jpeg, we just need the carousel logic

        const showSlide = (index) => {
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
            state.photoCarouselIndex = index;
        };

        const nextSlide = () => showSlide((state.photoCarouselIndex + 1) % slides.length);
        const prevSlide = () => showSlide((state.photoCarouselIndex - 1 + slides.length) % slides.length);

        const startAutoPlay = () => {
            if (state.prefersReducedMotion) return;
            state.photoCarouselTimer = setInterval(nextSlide, 4000);
        };

        const stopAutoPlay = () => {
            clearInterval(state.photoCarouselTimer);
            state.photoCarouselTimer = null;
        };

        if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoPlay(); prevSlide(); startAutoPlay(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoPlay(); nextSlide(); startAutoPlay(); });

        if (carousel) {
            carousel.addEventListener('mouseenter', stopAutoPlay);
            carousel.addEventListener('mouseleave', startAutoPlay);
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') { stopAutoPlay(); prevSlide(); startAutoPlay(); }
            if (e.key === 'ArrowRight') { stopAutoPlay(); nextSlide(); startAutoPlay(); }
        });

        startAutoPlay();
    }

    // ============================================
    // MISSIONS CAROUSEL
    // ============================================
    function initMissionsCarousel() {
        const carousel = $('#missionsCarousel');
        const prevBtn = $('#missionPrev');
        const nextBtn = $('#missionNext');
        const wrapper = $('.missions-carousel-wrapper');

        if (!carousel || !prevBtn || !nextBtn || !wrapper) return;

        const getCardWidth = () => {
            const card = carousel.querySelector('.mission-card');
            const gap = 24; // CSS gap
            return card ? card.offsetWidth + gap : 324;
        };

        const getVisibleCount = () => {
            const containerWidth = wrapper.offsetWidth - 80; // Account for buttons
            return Math.max(1, Math.floor(containerWidth / getCardWidth()));
        };

        const updateCarousel = () => {
            const cardWidth = getCardWidth();
            const visibleCount = getVisibleCount();
            const maxOffset = Math.max(0, carousel.children.length - visibleCount);
            state.missionsOffset = Math.min(state.missionsOffset, maxOffset);
            carousel.style.transform = `translateX(-${state.missionsOffset * cardWidth}px)`;
        };

        const goPrev = () => {
            state.missionsOffset = Math.max(0, state.missionsOffset - 1);
            updateCarousel();
        };

        const goNext = () => {
            const visibleCount = getVisibleCount();
            const maxOffset = Math.max(0, carousel.children.length - visibleCount);
            state.missionsOffset = Math.min(maxOffset, state.missionsOffset + 1);
            updateCarousel();
        };

        const autoPlay = () => {
            if (state.prefersReducedMotion) return;
            const visibleCount = getVisibleCount();
            const maxOffset = Math.max(0, carousel.children.length - visibleCount);
            state.missionsOffset = state.missionsOffset >= maxOffset ? 0 : state.missionsOffset + 1;
            updateCarousel();
        };

        prevBtn.addEventListener('click', () => { clearInterval(state.missionsTimer); goPrev(); startAutoPlay(); });
        nextBtn.addEventListener('click', () => { clearInterval(state.missionsTimer); goNext(); startAutoPlay(); });

        const startAutoPlay = () => {
            if (state.prefersReducedMotion) return;
            state.missionsTimer = setInterval(autoPlay, 3500);
        };

        wrapper.addEventListener('mouseenter', () => clearInterval(state.missionsTimer));
        wrapper.addEventListener('mouseleave', startAutoPlay);

        // Touch/swipe support
        let touchStartX = 0;
        carousel.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
        carousel.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                clearInterval(state.missionsTimer);
                diff > 0 ? goNext() : goPrev();
                startAutoPlay();
            }
        }, { passive: true });

        // Resize handler
        window.addEventListener('resize', debounce(updateCarousel, 250));

        startAutoPlay();
    }

    // ============================================
    // MOBILE MENU
    // ============================================
    function initMobileMenu() {
        const burger = $('#burger');
        const mobileMenu = $('#mobileMenu');
        const mobileLinks = $$('.mobile-menu .nav-link');

        if (!burger || !mobileMenu) return;

        burger.addEventListener('click', () => {
            const isOpen = burger.classList.toggle('open');
            mobileMenu.classList.toggle('open');
            state.isMobileMenuOpen = isOpen;
            document.body.style.overflow = isOpen ? 'hidden' : '';
            burger.setAttribute('aria-expanded', isOpen);
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('open');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
                state.isMobileMenuOpen = false;
                burger.setAttribute('aria-expanded', 'false');
            });
        });

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && state.isMobileMenuOpen) {
                burger.classList.remove('open');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
                state.isMobileMenuOpen = false;
                burger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    function initHeaderScroll() {
        const header = $('#header');
        if (!header) return;

        const onScroll = throttle(() => {
            header.classList.toggle('scrolled', window.scrollY > 20);
        }, 50);

        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ============================================
    // ACTIVE NAV ON SCROLL
    // ============================================
    function initActiveNav() {
        const sections = $$('section[id], footer[id]');
        const navLinks = $$('#nav .nav-link, .mobile-menu .nav-link');

        if (sections.length === 0 || navLinks.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    const active = document.querySelector(`#nav a[href="#${entry.target.id}"]`);
                    if (active) active.classList.add('active');
                }
            });
        }, {
            threshold: 0.35,
            rootMargin: '-80px 0px -80px 0px'
        });

        sections.forEach(s => observer.observe(s));
    }

    // ============================================
    // SCROLL REVEAL ANIMATIONS (Enhanced with exit animations)
    // ============================================
    function initScrollReveal() {
        if (state.prefersReducedMotion) {
            // Reveal all immediately
            $$('.reveal-up, .reveal-left, .reveal-right, .reveal-fade, .reveal-scale, .reveal-rotate, .reveal-flip, .section-header, .hex-card, .timeline-item, .review-card, .formation-item, .mission-card, .about-card, .lang-card, .about-photos, .about-text, .lang-title, .formations-title, .stagger-children').forEach(el => {
                el.classList.add('revealed');
            });
            return;
        }

        const revealSelectors = [
            '.reveal-up',
            '.reveal-left',
            '.reveal-right',
            '.reveal-fade',
            '.reveal-scale',
            '.reveal-rotate',
            '.reveal-flip',
            '.section-header',
            '.hex-card',
            '.timeline-item',
            '.review-card',
            '.formation-item',
            '.mission-card',
            '.about-card',
            '.lang-card',
            '.about-photos',
            '.about-text',
            '.lang-title',
            '.formations-title',
            '.stagger-children'
        ];

        const elements = $$(revealSelectors.join(', '));

        // Enhanced observer with exit animation support
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Entrance animation
                    entry.target.classList.add('revealed');
                    entry.target.classList.remove('exiting-up', 'exiting-down');
                    // Unobserve after reveal for one-time animations
                    // But keep observing sections for exit animations
                    if (!entry.target.classList.contains('section')) {
                        observer.unobserve(entry.target);
                    }
                } else {
                    // Exit animation for sections
                    if (entry.target.classList.contains('section')) {
                        const rect = entry.target.getBoundingClientRect();
                        const viewportHeight = window.innerHeight;

                        if (rect.bottom < 0) {
                            // Exited top
                            entry.target.classList.add('exiting-up');
                            entry.target.classList.remove('exiting-down', 'revealed');
                        } else if (rect.top > viewportHeight) {
                            // Exited bottom
                            entry.target.classList.add('exiting-down');
                            entry.target.classList.remove('exiting-up', 'revealed');
                        }
                    }
                }
            });
        }, {
            threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(el => observer.observe(el));

        // Also observe all sections for exit animations
        $$('section').forEach(section => observer.observe(section));
    }

    // ============================================
    // LANGUAGE BARS ANIMATION
    // ============================================
    function initLanguageBars() {
        const fills = $$('.lang-fill');
        if (fills.length === 0) return;

        fills.forEach(fill => {
            const width = fill.style.width || '0%';
            fill.dataset.targetWidth = width;
            fill.style.width = '0%';
        });

        if (state.prefersReducedMotion) {
            fills.forEach(fill => fill.style.width = fill.dataset.targetWidth);
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.width = entry.target.dataset.targetWidth;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        fills.forEach(fill => observer.observe(fill));
    }

    // ============================================
    // 3D HEX CARD TILT EFFECT
    // ============================================
    function initHexCardTilt() {
        if (state.prefersReducedMotion) return;

        const cards = $$('.hex-card');
        if (cards.length === 0) return;

        cards.forEach(card => {
            const hexShape = card.querySelector('.hex-shape');
            const hexInner = card.querySelector('.hex-inner');

            let rafId = null;

            const handleMouseMove = (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;

                // Clamp values
                const rotateY = Math.max(-20, Math.min(20, x * 25));
                const rotateX = Math.max(-20, Math.min(20, -y * 25));

                cancelAnimationFrame(rafId);
                rafId = requestAnimationFrame(() => {
                    card.style.transform = `
                        perspective(1000px)
                        rotateY(${rotateY}deg)
                        rotateX(${rotateX}deg)
                        translateY(-12px)
                        scale(1.03)
                    `;
                    if (hexShape) {
                        hexShape.style.transform = `
                            scale(1.15)
                            rotateY(${rotateY * 0.6}deg)
                            rotateX(${rotateX * 0.6}deg)
                        `;
                    }
                    if (hexInner) {
                        hexInner.style.transform = `translateZ(30px) scale(1.1)`;
                    }
                });
            };

            const handleMouseLeave = () => {
                cancelAnimationFrame(rafId);
                card.style.transform = '';
                if (hexShape) hexShape.style.transform = '';
                if (hexInner) hexInner.style.transform = '';
            };

            card.addEventListener('mousemove', handleMouseMove);
            card.addEventListener('mouseleave', handleMouseLeave);
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    function initSmoothScroll() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;

            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const header = $('#header');
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: state.prefersReducedMotion ? 'auto' : 'smooth'
            });

            // Close mobile menu if open
            if (state.isMobileMenuOpen) {
                $('#burger')?.classList.remove('open');
                $('#mobileMenu')?.classList.remove('open');
                document.body.style.overflow = '';
                state.isMobileMenuOpen = false;
            }
        });
    }

    // ============================================
    // FORMATION ITEMS 3D HOVER
    // ============================================
    function initFormationItems() {
        if (state.prefersReducedMotion) return;

        const items = $$('.formation-item');
        items.forEach(item => {
            item.addEventListener('mousemove', (e) => {
                const rect = item.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;

                const rotateY = Math.max(-8, Math.min(8, x * 12));
                const rotateX = Math.max(-8, Math.min(8, -y * 12));

                item.style.transform = `
                    perspective(800px)
                    translateY(-8px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                `;
            });

            item.addEventListener('mouseleave', () => {
                item.style.transform = '';
            });
        });
    }

    // ============================================
    // PARALLAX HERO BACKGROUND
    // ============================================
    function initHeroParallax() {
        if (state.prefersReducedMotion) return;

        const heroImg = $('.hero-img');
        if (!heroImg) return;

        const handleScroll = throttle(() => {
            const scrolled = window.scrollY;
            const heroHeight = $('.hero')?.offsetHeight || 0;

            if (scrolled < heroHeight) {
                const translateY = scrolled * 0.3;
                heroImg.style.transform = `translateY(${translateY}px)`;
            }
        }, 16);

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // ============================================
    // PERFORMANCE: LAZY LOAD IMAGES
    // ============================================
    function initLazyImages() {
        if (!('IntersectionObserver' in window)) return;

        const images = $$('img[loading="lazy"]');
        if (images.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.removeAttribute('loading');
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '100px' });

        images.forEach(img => observer.observe(img));
    }

    // ============================================
    // SERVICE WORKER REGISTRATION
    // ============================================
    function initServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js').catch(() => {});
            });
        }
    }

    // ============================================
    // INITIALIZATION
    // ============================================
    function init() {
        // Critical - run immediately
        initHero();
        initMobileMenu();
        initHeaderScroll();
        initSmoothScroll();
        disableRightClick();

        // Defer non-critical
        requestIdleCallback(() => {
            initPhotoCarousel();
            initMissionsCarousel();
            initActiveNav();
            initScrollReveal();
            initLanguageBars();
            initHexCardTilt();
            initFormationItems();
            initHeroParallax();
            initLazyImages();
            initServiceWorker();
        }, { timeout: 2000 });
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose for debugging
    window.PortfolioApp = {
        state,
        initHero,
        initPhotoCarousel,
        initMissionsCarousel
    };
})();