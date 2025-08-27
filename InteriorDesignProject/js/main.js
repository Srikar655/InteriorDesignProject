document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        if(preloader) {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }
    });

    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    if(header){
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // --- Initialize AOS (Animate on Scroll) ---
    AOS.init({ duration: 800, once: true, offset: 50 });

    // --- Initialize Swipers ---
    new Swiper('.swiper-hero', {
        loop: true, effect: 'fade',
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });

    new Swiper('.swiper-testimonials', {
        loop: true, slidesPerView: 1, spaceBetween: 30,
        autoplay: { delay: 6000 },
        pagination: { el: '.swiper-pagination', clickable: true },
    });

    // --- Initialize GLightbox ---
    const lightbox = GLightbox({ selector: '.glightbox' });

    // --- Smooth Portfolio Filtering ---
    const filterContainer = document.querySelector('.portfolio-filters');
    if (filterContainer) {
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        filterContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                filterContainer.querySelector('.active').classList.remove('active');
                e.target.classList.add('active');
                const filterValue = e.target.dataset.filter;

                portfolioItems.forEach(item => {
                    const isVisible = filterValue === 'all' || item.dataset.category === filterValue;
                    item.classList.toggle('is-hidden', !isVisible);
                });
            }
        });
    }

    // --- Mobile Menu Toggle & Body Scroll Lock ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isActive = menuToggle.classList.toggle('is-active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('nav-open');
            menuToggle.setAttribute('aria-expanded', isActive);
            menuToggle.setAttribute('aria-label', isActive ? 'Close menu' : 'Open menu');
        });
        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('is-active');
                navLinks.classList.remove('active');
                document.body.classList.remove('nav-open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Open menu');
            });
        });
    }
    
    // --- Active Navigation Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - (header.offsetHeight + 10)) {
                current = section.getAttribute('id');
            }
        });

        navAnchors.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    }, { passive: true }); // Performance optimization
});

