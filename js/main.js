(function () {
    'use strict';

    const defaultServices = [
        {
            id: 1,
            icon: 'fa-chart-line',
            title: 'Social Media Growth',
            desc: 'Organic and paid strategies to grow your follower base and engagement across all major platforms.'
        },
        {
            id: 2,
            icon: 'fa-briefcase',
            title: 'Professional Business Setup',
            desc: 'Complete business profile creation and optimization for a professional online presence.'
        },
        {
            id: 3,
            icon: 'fa-adversal',
            title: 'Meta Ads Management',
            desc: 'Targeted Facebook and Instagram ad campaigns optimized for conversions and ROI.'
        },
        {
            id: 4,
            icon: 'fa-code',
            title: 'Pixel Setup',
            desc: 'Meta Pixel installation, event tracking, and audience building for retargeting campaigns.'
        },
        {
            id: 5,
            icon: 'fa-calendar-check',
            title: 'Content Planning',
            desc: 'Strategic content calendars tailored to your brand voice and marketing goals.'
        },
        {
            id: 6,
            icon: 'fa-store',
            title: 'Google My Business Setup',
            desc: 'GMB profile optimization, verification, and management for local search visibility.'
        },
        {
            id: 7,
            icon: 'fa-palette',
            title: 'Social Media Content Design',
            desc: 'Eye-catching graphics, videos, and carousels that stop the scroll and drive engagement.'
        }
    ];

    const defaultPackages = [
        {
            id: 1,
            name: 'Startup Package',
            desc: 'Perfect for new businesses and startups looking to establish their online presence.',
            price: '৳15,000',
            period: '/month',
            featured: false,
            features: [
                'Social Media Profile Setup (3 Platforms)',
                '12 Professional Posts per Month',
                'Basic Content Strategy',
                'Hashtag Research',
                'Monthly Performance Report',
                'Email Support'
            ]
        },
        {
            id: 2,
            name: 'Growth Package',
            desc: 'For established businesses ready to scale with advanced marketing strategies.',
            price: '৳35,000',
            period: '/month',
            featured: true,
            features: [
                'Everything in Startup Package',
                'Meta Ads Management (2 Campaigns)',
                'Pixel Setup & Tracking',
                '20 Premium Posts per Month',
                'Google My Business Management',
                'Weekly Performance Reports',
                'Priority Support & Consultation',
                'A/B Testing & Optimization'
            ]
        }
    ];

    const defaultPortfolio = [
        { id: 1, title: 'E-Commerce Brand Growth', tag: 'Meta Ads', icon: 'fa-cart-shopping', color: '#2563eb', image: 'https://picsum.photos/seed/ecommerce/600/400' },
        { id: 2, title: 'Local Restaurant Launch', tag: 'GMB Setup', icon: 'fa-utensils', color: '#10b981', image: 'https://picsum.photos/seed/restaurant/600/400' },
        { id: 3, title: 'Fashion Influencer Campaign', tag: 'Content Design', icon: 'fa-camera', color: '#f59e0b', image: 'https://picsum.photos/seed/fashion/600/400' },
        { id: 4, title: 'Tech Startup Branding', tag: 'Business Setup', icon: 'fa-laptop-code', color: '#8b5cf6', image: 'https://picsum.photos/seed/startup/600/400' },
        { id: 5, title: 'Real Estate Ad Campaign', tag: 'Meta Ads', icon: 'fa-building', color: '#ef4444', image: 'https://picsum.photos/seed/realestate/600/400' },
        { id: 6, title: 'Fitness Brand Content', tag: 'Content Planning', icon: 'fa-dumbbell', color: '#06b6d4', image: 'https://picsum.photos/seed/fitness/600/400' }
    ];

    const defaultTestimonials = [
        { id: 1, name: 'Sarah Rahman', role: 'CEO, StyleHub BD', text: 'Their social media strategy transformed our online presence. Our engagement rate has increased by 300% in just 3 months. Highly recommended!', color: '#2563eb' },
        { id: 2, name: 'Kamal Hossain', role: 'Owner, Taste of Dhaka', text: 'The Google My Business setup alone brought us 50+ new customers in the first month. Professional service with real results.', color: '#10b981' },
        { id: 3, name: 'Nusrat Jahan', role: 'Founder, Glamour Boutique', text: 'Their Meta Ads management doubled our sales within the first campaign. The team truly understands the Bangladeshi market.', color: '#8b5cf6' },
        { id: 4, name: 'Rafi Islam', role: 'Director, TechSolve Ltd', text: 'From content planning to pixel setup, they handled everything flawlessly. Our ROI has never been better.', color: '#f59e0b' }
    ];

    function getLocalData(key, defaults) {
        try {
            const stored = localStorage.getItem(key);
            return stored ? JSON.parse(stored) : defaults;
        } catch {
            return defaults;
        }
    }

    function getServices() { return getLocalData('smm_services', defaultServices); }
    function getPackages() { return getLocalData('smm_packages', defaultPackages); }
    function getPortfolio() { return getLocalData('smm_portfolio', defaultPortfolio); }
    function getTestimonials() { return getLocalData('smm_testimonials', defaultTestimonials); }

    function renderServices() {
        const grid = document.getElementById('servicesGrid');
        if (!grid) return;
        const services = getServices();
        grid.innerHTML = services.map(s => `
            <div class="service-card fade-in">
                <div class="service-icon"><i class="fas ${s.icon}"></i></div>
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
            </div>
        `).join('');
    }

    function renderPackages() {
        const grid = document.getElementById('packagesGrid');
        if (!grid) return;
        const packages = getPackages();
        grid.innerHTML = packages.map(p => `
            <div class="package-card fade-in ${p.featured ? 'featured' : ''}">
                ${p.featured ? '<div class="package-badge">Most Popular</div>' : ''}
                <h3 class="package-name">${p.name}</h3>
                <p class="package-desc">${p.desc}</p>
                <div class="package-price">
                    <span class="price">${p.price}</span>
                    <span class="period">${p.period}</span>
                </div>
                <ul class="package-features">
                    ${p.features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('')}
                </ul>
                <a href="#contact" class="btn btn-primary btn-block">Get Started</a>
            </div>
        `).join('');
    }

    function renderPortfolio() {
        const grid = document.getElementById('portfolioGrid');
        if (!grid) return;
        const items = getPortfolio();
        grid.innerHTML = items.map(item => {
            const hasImage = item.image && !item.image.startsWith('fa-');
            return `
            <div class="portfolio-item fade-in">
                <div class="portfolio-image" style="background: ${hasImage ? `url(${item.image}) center/cover` : `${item.color}15`};">
                    ${hasImage ? '' : `<div class="icon-bg" style="color: ${item.color};"><i class="fas ${item.icon}"></i></div>`}
                    <div class="portfolio-overlay">
                        <div class="portfolio-overlay-content">
                            <h3>${item.title}</h3>
                            <p>${item.tag}</p>
                        </div>
                    </div>
                </div>
                <div class="portfolio-info">
                    <span class="portfolio-tag">${item.tag}</span>
                    <h3>${item.title}</h3>
                </div>
            </div>
            `;
        }).join('');
    }

    function renderTestimonials() {
        const track = document.getElementById('testimonialsTrack');
        const dots = document.getElementById('carouselDots');
        if (!track) return;
        const items = getTestimonials();
        track.innerHTML = items.map(t => `
            <div class="testimonial-card">
                <div class="testimonial-content">
                    <p class="testimonial-text">${t.text}</p>
                    <div class="testimonial-author">
                        <div class="testimonial-avatar" style="background: ${t.color};">${t.name.charAt(0)}</div>
                        <div class="testimonial-author-info">
                            <h4>${t.name}</h4>
                            <p>${t.role}</p>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        dots.innerHTML = items.map((_, i) => `<button class="carousel-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Testimonial ${i + 1}"></button>`).join('');
    }

    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        const track = document.getElementById('testimonialsTrack');
        const dots = document.querySelectorAll('.carousel-dot');
        if (!track) return;
        const total = track.children.length;
        if (index < 0) index = total - 1;
        if (index >= total) index = 0;
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    function startAutoplay() {
        stopAutoplay();
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoplay() {
        if (slideInterval) { clearInterval(slideInterval); slideInterval = null; }
    }

    function initCarousel() {
        const prevBtn = document.querySelector('.carousel-prev');
        const nextBtn = document.querySelector('.carousel-next');
        const dots = document.getElementById('carouselDots');
        if (!prevBtn || !nextBtn) return;
        prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay(); });
        nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay(); });
        dots.addEventListener('click', (e) => {
            if (e.target.classList.contains('carousel-dot')) {
                goToSlide(parseInt(e.target.dataset.index));
                startAutoplay();
            }
        });
        const carousel = document.querySelector('.testimonials-carousel');
        carousel.addEventListener('mouseenter', stopAutoplay);
        carousel.addEventListener('mouseleave', startAutoplay);
        startAutoplay();
    }

    function initStatsCounter() {
        const stats = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.count);
                    let current = 0;
                    const increment = Math.ceil(target / 40);
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) { current = target; clearInterval(timer); }
                        el.textContent = current;
                    }, 30);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        stats.forEach(s => observer.observe(s));
    }

    function handleContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        const name = document.getElementById('formName');
        const email = document.getElementById('formEmail');
        const message = document.getElementById('formMessage');

        function validateField(field) {
            const error = field.parentElement.querySelector('.form-error');
            if (field.hasAttribute('required') && !field.value.trim()) {
                field.classList.add('error');
                if (error) error.textContent = 'This field is required';
                return false;
            }
            if (field.type === 'email' && field.value.trim()) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!re.test(field.value.trim())) {
                    field.classList.add('error');
                    if (error) error.textContent = 'Please enter a valid email';
                    return false;
                }
            }
            field.classList.remove('error');
            if (error) error.textContent = '';
            return true;
        }

        [name, email, message].forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                if (field.classList.contains('error')) validateField(field);
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const validName = validateField(name);
            const validEmail = validateField(email);
            const validMsg = validateField(message);
            if (!validName || !validEmail || !validMsg) return;

            const inquiries = JSON.parse(localStorage.getItem('smm_inquiries') || '[]');
            inquiries.push({
                id: Date.now(),
                name: name.value.trim(),
                email: email.value.trim(),
                phone: document.getElementById('formPhone').value.trim(),
                service: document.getElementById('formService').value,
                message: message.value.trim(),
                date: new Date().toISOString(),
                read: false
            });
            localStorage.setItem('smm_inquiries', JSON.stringify(inquiries));

            form.innerHTML = `
                <div style="text-align: center; padding: 40px 20px;">
                    <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--secondary); margin-bottom: 20px;"></i>
                    <h3>Message Sent Successfully!</h3>
                    <p style="color: var(--text-secondary); margin-top: 8px;">We'll get back to you within 24 hours.</p>
                </div>
            `;
        });
    }

    function initTypedText() {
        const el = document.querySelector('.typed-text');
        if (!el) return;
        const words = ['Grow Followers', 'Run Ads', 'Build Brands', 'Generate Leads', 'Scale Business'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const word = words[wordIndex];
            if (isDeleting) {
                el.textContent = word.substring(0, charIndex - 1);
                charIndex--;
            } else {
                el.textContent = word.substring(0, charIndex + 1);
                charIndex++;
            }
            if (!isDeleting && charIndex === word.length) {
                isDeleting = true;
                setTimeout(type, 2000);
                return;
            }
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }
            setTimeout(type, isDeleting ? 50 : 100);
        }
        type();
    }

    function initScrollAnimations() {
        const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        elements.forEach(el => observer.observe(el));
    }

    function initNavbarScroll() {
        const navbar = document.getElementById('navbar');
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const current = window.scrollY;
            if (current > 80) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            lastScroll = current;
        });
    }

    function initScrollToTop() {
        const btn = document.getElementById('scrollTop');
        if (!btn) return;
        window.addEventListener('scroll', () => {
            btn.classList.toggle('visible', window.scrollY > 500);
        });
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    function initMobileMenu() {
        const toggle = document.getElementById('navToggle');
        const menu = document.getElementById('navMenu');
        if (!toggle || !menu) return;
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            menu.classList.toggle('active');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                menu.classList.remove('active');
            });
        });
    }

    function initThemeToggle() {
        const toggle = document.getElementById('themeToggle');
        if (!toggle) return;
        const saved = localStorage.getItem('smm_theme') || 'light';
        document.documentElement.setAttribute('data-theme', saved);
        toggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('smm_theme', next);
        });
    }

    function init() {
        renderServices();
        renderPackages();
        renderPortfolio();
        renderTestimonials();
        initCarousel();
        initStatsCounter();
        handleContactForm();
        initTypedText();
        initScrollAnimations();
        initNavbarScroll();
        initScrollToTop();
        initMobileMenu();
        initThemeToggle();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
