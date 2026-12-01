// ===== HERO CAROUSEL (images <img> object-cover) =====
const heroImgs = document.querySelectorAll('.hero-img');
const dots = document.querySelectorAll('.carousel-dots .dot');
let heroIndex = 0;
let heroTimer;

function showHeroSlide(index) {
    heroImgs.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    heroImgs[index].classList.add('active');
    dots[index].classList.add('active');
    heroIndex = index;
}

function startHeroCarousel() {
    heroTimer = setInterval(() => showHeroSlide((heroIndex + 1) % heroImgs.length), 4500);
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        clearInterval(heroTimer);
        showHeroSlide(parseInt(dot.dataset.index));
        startHeroCarousel();
    });
});

startHeroCarousel();

// ===== HERO SKILLS ANIMATION =====
const skillItems = document.querySelectorAll('.skill-item');
let highlightIndex = 0;

function highlightSkill() {
    skillItems.forEach(s => s.classList.remove('highlighted'));
    skillItems[highlightIndex].classList.add('highlighted');
    highlightIndex = (highlightIndex + 1) % skillItems.length;
}

setTimeout(() => {
    highlightSkill();
    setInterval(highlightSkill, 1500);
}, 800);

// ===== PHOTO CAROUSEL =====
const photoSlides = document.querySelectorAll('.photo-slide');
let photoIndex = 0;
let photoTimer;

function showPhoto(index) {
    photoSlides.forEach(s => s.classList.remove('active'));
    photoIndex = (index + photoSlides.length) % photoSlides.length;
    photoSlides[photoIndex].classList.add('active');
}

document.querySelector('.photo-next')?.addEventListener('click', () => {
    clearInterval(photoTimer);
    showPhoto(photoIndex + 1);
    startPhotoCarousel();
});
document.querySelector('.photo-prev')?.addEventListener('click', () => {
    clearInterval(photoTimer);
    showPhoto(photoIndex - 1);
    startPhotoCarousel();
});

function startPhotoCarousel() {
    photoTimer = setInterval(() => showPhoto(photoIndex + 1), 3500);
}
startPhotoCarousel();

// ===== MISSIONS CAROUSEL =====
const carousel = document.getElementById('missionsCarousel');
const prevBtn = document.getElementById('missionPrev');
const nextBtn = document.getElementById('missionNext');

function getCardWidth() {
    const card = carousel?.querySelector('.mission-card');
    if (!card) return 280;
    return card.offsetWidth + 20; // width + gap
}

let missionOffset = 0;
const visibleCards = () => Math.floor(carousel.parentElement.offsetWidth / getCardWidth());

function updateMissionCarousel() {
    const maxOffset = Math.max(0, carousel.children.length - visibleCards());
    missionOffset = Math.min(missionOffset, maxOffset);
    carousel.style.transform = `translateX(-${missionOffset * getCardWidth()}px)`;
}

prevBtn?.addEventListener('click', () => {
    missionOffset = Math.max(0, missionOffset - 1);
    updateMissionCarousel();
});
nextBtn?.addEventListener('click', () => {
    const maxOffset = Math.max(0, carousel.children.length - visibleCards());
    missionOffset = Math.min(maxOffset, missionOffset + 1);
    updateMissionCarousel();
});

// Auto-scroll missions
let missionTimer = setInterval(() => {
    const maxOffset = Math.max(0, carousel.children.length - visibleCards());
    if (missionOffset >= maxOffset) missionOffset = 0;
    else missionOffset++;
    updateMissionCarousel();
}, 3000);

carousel?.addEventListener('mouseenter', () => clearInterval(missionTimer));
carousel?.addEventListener('mouseleave', () => {
    missionTimer = setInterval(() => {
        const maxOffset = Math.max(0, carousel.children.length - visibleCards());
        if (missionOffset >= maxOffset) missionOffset = 0;
        else missionOffset++;
        updateMissionCarousel();
    }, 3000);
});

// ===== MOBILE MENU =====
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger?.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});

mobileMenu?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
    });
});

// ===== ACTIVE NAV ON SCROLL =====
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('#nav .nav-link, .mobile-menu .nav-link');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(l => l.classList.remove('active'));
            const active = document.querySelector(`#nav a[href="#${entry.target.id}"]`);
            if (active) active.classList.add('active');
        }
    });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// ===== SCROLL ANIMATIONS =====
const animatedEls = document.querySelectorAll('.animate-fade-in-up, .animate-reveal-right, .animate-reveal-left');

const animObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            animObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

animatedEls.forEach(el => {
    el.style.animationPlayState = 'paused';
    animObserver.observe(el);
});

// ===== LANGUAGE BARS ANIMATION =====
const langFills = document.querySelectorAll('.lang-fill');
const langObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = entry.target.style.width;
            langObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

langFills.forEach(fill => {
    const targetWidth = fill.style.width;
    fill.style.width = '0';
    setTimeout(() => langObserver.observe(fill), 100);
    const lo = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                fill.style.width = targetWidth;
                lo.unobserve(fill);
            }
        });
    }, { threshold: 0.5 });
    lo.observe(fill);
});
