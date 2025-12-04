/* ==================================================
  TABLE OF CONTENTS
==================================================
  1. GLOBAL STATE & SELECTORS
  2. MAIN INITIALIZATION
  3. DATA LOADING
  4. UI POPULATION (HERO, ABOUT, SKILLS, ETC.)
  5. EVENT LISTENERS & UI HANDLERS
     - Theme Toggle
     - Mobile Navigation
     - Header Scroll Effect
     - Scroll-Up Button
     - Active Nav Link on Scroll
     - Contact Form
  6. LIBRARY INITIALIZATIONS
     - Typed.js
     - AOS.js
     - Swiper.js
     - GSAP Animations
     - Vanilla Tilt.js
==================================================*/

(function() {
    'use strict';

    /**
     * 1. GLOBAL STATE & SELECTORS
     */
    let portfolioData = {};
    const body = document.body;
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');

    /**
     * 2. MAIN INITIALIZATION
     * Runs when the DOM is fully loaded.
     */
    document.addEventListener('DOMContentLoaded', () => {
        initApp();
    });

    /**
     * Asynchronously initializes all components of the app.
     */
    async function initApp() {
        try {
            await loadData();
            
            // Populate UI first
            populateHero();
            populateAbout();
            populateSkills();
            populateProjects();
            populateEducation();
            populateCertifications();
            populateContactAndFooter();

            // Then initialize libraries that depend on populated content
            initTyped();
            initSwipers();
            initAOS();
            initGSAP();
            initVanillaTilt();
            
            // Initialize event listeners
            initThemeToggle();
            initMobileNav();
            initHeaderScroll();
            initScrollUp();
            initActiveNavOnScroll();
            initContactForm();

            console.log("Portfolio website initialized successfully.");

        } catch (error) {
            console.error("Initialization failed:", error);
        }
    }

    /**
     * 3. DATA LOADING
     * Fetches portfolio data from data.json
     */
    async function loadData() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            portfolioData = await response.json();
        } catch (error) {
            console.error("Could not fetch portfolio data:", error);
            // You could display a user-friendly error message on the page here
        }
    }

    /**
     * 4. UI POPULATION
     * Functions to inject data from portfolioData into the HTML.
     */
    
    function populateHero() {
        const profile = portfolioData.profile;
        if (!profile) return;

        document.title = `${profile.name} | ${profile.titles[0] || 'Portfolio'}`;
        document.getElementById('hero-name').textContent = profile.name;
        document.getElementById('hero-intro').textContent = profile.intro;
        document.getElementById('hero-resume-btn').href = profile.resumePath;
        
        // FIXED: Use the same profile image path as in index.html
        document.getElementById('hero-profile-img').src = 'assets/images/profile.jpg';
        
        // Social links
        if (profile.social) {
            if (profile.social.linkedin) document.getElementById('home-linkedin-link').href = profile.social.linkedin;
            if (profile.social.github) document.getElementById('home-github-link').href = profile.social.github;
        }
    }

    function populateAbout() {
        const about = portfolioData.about;
        if (!about) return;

        // FIXED: Use the same about image path as in index.html
        document.getElementById('about-img').src = 'assets/images/about-pic.jpg';
        document.getElementById('about-summary').textContent = about.summary || '';
        document.getElementById('about-languages').textContent = (about.languages || []).join(' / ');
        document.getElementById('about-resume-btn').href = (portfolioData.profile && portfolioData.profile.resumePath) || '#';
    }

    function populateSkills() {
        const skills = portfolioData.skills;
        const container = document.getElementById('skills-container');
        if (!skills || !container) return;

        container.innerHTML = ''; // Clear any fallback content
        skills.forEach(category => {
            const categoryEl = document.createElement('div');
            categoryEl.className = 'skill-category';
            categoryEl.setAttribute('data-aos', 'fade-up');

            // FIXED: Do NOT render images for each skill — only show the skill name
            const itemsHTML = category.items.map(skill => `
                <div class="skill-item">
                    <span>${skill.name}</span>
                </div>
            `).join('');

            categoryEl.innerHTML = `
                <h3 class="skill-category-title">${category.category}</h3>
                <div class="skill-list">
                    ${itemsHTML}
                </div>
            `;
            container.appendChild(categoryEl);
        });
    }

    function populateProjects() {
        const projects = portfolioData.projects;
        const wrapper = document.getElementById('projects-wrapper');
        if (!projects || !wrapper) return;

        wrapper.innerHTML = '';
        projects.forEach(project => {
            const slide = document.createElement('div');
            slide.className = 'swiper-slide project-card';
            slide.setAttribute('data-aos', 'fade-up');

            const tagsHTML = (project.tools || []).map(tool => `<span class="tech-tag">${tool}</span>`).join('');

            slide.innerHTML = `
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}">
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tags">
                        ${tagsHTML}
                    </div>
                    <div class="project-links">
                        <a href="${project.github}" target="_blank" class="project-link">GitHub <i class='bx bxl-github'></i></a>
                        ${project.demo && project.demo !== '#' ? `<a href="${project.demo}" target="_blank" class="project-link">Demo <i class='bx bx-link-external'></i></a>` : ''}
                    </div>
                </div>
            `;
            wrapper.appendChild(slide);
        });
    }

    function populateEducation() {
        const education = portfolioData.education;
        const timeline = document.getElementById('education-timeline');
        if (!education || !timeline) return;

        timeline.innerHTML = '';
        education.forEach((edu, index) => {
            const item = document.createElement('div');
            item.className = 'timeline-item';
            item.setAttribute('data-aos', (index % 2 === 0) ? 'fade-left' : 'fade-right');
            
            item.innerHTML = `
                <div class="timeline-content">
                    <h3 class="timeline-title">${edu.degree}</h3>
                    <p class="timeline-institution">${edu.institution}</p>
                    <span class="timeline-date">${edu.year}</span>
                    <span class="timeline-gpa">${edu.gpa}</span>
                </div>
            `;
            timeline.appendChild(item);
        });
    }

    function populateCertifications() {
        const certifications = portfolioData.certifications;
        const grid = document.getElementById('certifications-grid');
        if (!certifications || !grid) return;

        grid.innerHTML = '';
        certifications.forEach(cert => {
            const card = document.createElement('div');
            card.className = 'certification-card';
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('data-tilt', ''); // For Vanilla Tilt

            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">
                        <img src="${cert.image}" alt="${cert.title}">
                    </div>
                    <div class="card-back">
                        <h3 class="cert-title">${cert.title}</h3>
                        <p class="cert-issuer">${cert.issuer}</p>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    function populateContactAndFooter() {
        const profile = portfolioData.profile;
        if (!profile) return;

        // Contact
        document.getElementById('contact-email').textContent = profile.email || '';
        document.getElementById('contact-email-link').href = `mailto:${profile.email || ''}`;
        document.getElementById('contact-phone').textContent = profile.phone || '';
        document.getElementById('contact-phone-link').href = `tel:${(profile.phone || '').replace(/\s/g, '')}`;
        document.getElementById('contact-location').textContent = profile.location || '';

        // Footer
        document.getElementById('footer-name').textContent = profile.name || '';
        document.getElementById('footer-subtitle').textContent = (profile.titles || []).join(' • ');
        if (profile.social) {
            if (profile.social.linkedin) document.getElementById('footer-linkedin-link').href = profile.social.linkedin;
            if (profile.social.github) document.getElementById('footer-github-link').href = profile.social.github;
        }
        document.getElementById('footer-resume-btn').href = profile.resumePath || '#';
        document.getElementById('footer-year').textContent = new Date().getFullYear();
    }


    /**
     * 5. EVENT LISTENERS & UI HANDLERS
     */

    function initThemeToggle() {
        const themeButton = document.getElementById('theme-button');
        
        // Load saved theme
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme === 'light') {
            body.classList.add('light-mode');
            themeButton.classList.remove('bx-moon');
            themeButton.classList.add('bx-sun');
        }

        themeButton.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            
            // Save theme
            if (body.classList.contains('light-mode')) {
                localStorage.setItem('theme', 'light');
                themeButton.classList.remove('bx-moon');
                themeButton.classList.add('bx-sun');
            } else {
                localStorage.setItem('theme', 'dark');
                themeButton.classList.remove('bx-sun');
                themeButton.classList.add('bx-moon');
            }
        });
    }

    function initMobileNav() {
        const navToggle = document.getElementById('nav-toggle');
        const navClose = document.getElementById('nav-close');
        const navLinks = document.querySelectorAll('.nav-link');

        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.add('show-menu');
            });
        }

        if (navClose) {
            navClose.addEventListener('click', () => {
                navMenu.classList.remove('show-menu');
            });
        }

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show-menu');
            });
        });
    }

    function initHeaderScroll() {
        window.addEventListener('scroll', () => {
            if (window.scrollY >= 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    function initScrollUp() {
        const scrollUp = document.getElementById('scroll-up');
        window.addEventListener('scroll', () => {
            if (window.scrollY >= 560) {
                scrollUp.classList.add('show-scroll');
            } else {
                scrollUp.classList.remove('show-scroll');
            }
        });
    }

    function initActiveNavOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5 // 50% of the section must be visible
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const id = entry.target.getAttribute('id');
                const navLink = document.querySelector(`.nav-menu a[href*="${id}"]`);
                
                if (entry.isIntersecting) {
                    // Remove active from all
                    document.querySelectorAll('.nav-link.active-link').forEach(link => {
                        link.classList.remove('active-link');
                    });
                    // Add active to current
                    if (navLink) {
                        navLink.classList.add('active-link');
                    }
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });
    }

    function initContactForm() {
        const form = document.getElementById('contact-form');
        const formMessage = document.getElementById('form-message');

        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const object = {};
            formData.forEach((value, key) => {
                object[key] = value;
            });
            const json = JSON.stringify(object);
            
            formMessage.textContent = 'Sending...';
            formMessage.className = 'form-message';

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: json
                });

                const result = await response.json();
                
                if (result.success) {
                    formMessage.textContent = 'Message sent successfully!';
                    formMessage.classList.add('success');
                    form.reset();
                } else {
                    formMessage.textContent = result.message || 'An error occurred.';
                    formMessage.classList.add('error');
                }
            } catch (error) {
                console.error('Form submission error:', error);
                formMessage.textContent = 'An error occurred. Please try again.';
                formMessage.classList.add('error');
            }

            setTimeout(() => {
                formMessage.textContent = '';
                formMessage.className = 'form-message';
            }, 5000);
        });
    }


    /**
     * 6. LIBRARY INITIALIZATIONS
     */

    function initTyped() {
        if (portfolioData.profile && portfolioData.profile.titles) {
            new Typed('#typed-strings', {
                strings: portfolioData.profile.titles,
                typeSpeed: 70,
                backSpeed: 50,
                backDelay: 2000,
                loop: true
            });
        }
    }
    
    function initAOS() {
        AOS.init({
            duration: 1000,   // Animation duration
            easing: 'ease-in-out',
            once: true,      // Whether animation should happen only once
            mirror: false,   // Whether elements should animate out while scrolling past them
            offset: 100,      // Offset (in px) from the original trigger point
        });
    }

    function initSwipers() {
        // Projects Swiper
        new Swiper('.projects-container', {
            loop: true,
            grabCursor: true,
            spaceBetween: 24,
            
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },

            breakpoints: {
                // when window width is >= 568px
                568: {
                    slidesPerView: 2,
                },
                // when window width is >= 768px
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30
                },
                // when window width is >= 1024px
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30
                }
            }
        });
    }

    function initGSAP() {
        // Animate hero content on load
        gsap.from('.home-content > *', {
            opacity: 0,
            y: 30,
            duration: 1,
            stagger: 0.2,
            delay: 0.3,
            ease: 'power3.out'
        });

        // Animate hero image
        gsap.from('.home-image-wrapper', {
            opacity: 0,
            scale: 0.8,
            duration: 1.5,
            delay: 0.2,
            ease: 'elastic.out(1, 0.3)'
        });

        // Animate social links
        gsap.from('.home-social-link', {
            opacity: 0,
            x: -20,
            duration: 0.8,
            stagger: 0.2,
            delay: 0.8,
            ease: 'power3.out'
        });

        // Animate scroll down cue
        gsap.from('.home-scroll', {
            opacity: 0,
            y: 20,
            duration: 1,
            delay: 1.5,
            ease: 'power2.out'
        });
    }

    function initVanillaTilt() {
        VanillaTilt.init(document.querySelectorAll('.about-image-wrapper, .certification-card'), {
            max: 15,          // Max tilt rotation (degrees)
            speed: 400,       // Speed of the enter/exit transition
            glare: true,      // If it "glared"
            'max-glare': 0.25 // Glare opacity (0.5 = 50%, 1 = 100%)
        });
    }

})();
