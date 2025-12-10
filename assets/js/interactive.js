/* ============================================
   Interactive JavaScript
   K3 Garment - Modern UI Enhancement
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // SCROLL PROGRESS INDICATOR
    // ============================================
    const createScrollIndicator = () => {
        const indicator = document.createElement('div');
        indicator.className = 'scroll-indicator';
        indicator.id = 'scroll-progress';
        document.body.appendChild(indicator);

        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            indicator.style.width = scrolled + '%';
        });
    };

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: '-50px',
        threshold: 0.15
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                // For staggered children animation
                const children = entry.target.querySelectorAll('.animate-child');
                children.forEach((child, index) => {
                    child.style.transitionDelay = `${index * 100}ms`;
                    child.classList.add('revealed');
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply to all sections and cards
    document.querySelectorAll('section, .team-member, .stat-card, .vision-card, .mission-card, .feature-card, article').forEach(el => {
        el.classList.add('reveal-on-scroll');
        revealOnScroll.observe(el);
    });

    // Elements to observe - exclude critical page sections to prevent hiding content
    // Only animate cards and interactive elements, not main structural sections
    const animateElements = document.querySelectorAll('.info-card, .check-item, .team-member, .stat-card, .vision-card, .mission-card');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        revealOnScroll.observe(el);
    });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ============================================
    // PARALLAX EFFECT FOR HERO SECTIONS
    // ============================================
    const heroSections = document.querySelectorAll('.page-hero, .banner-enhanced');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        heroSections.forEach(hero => {
            const rate = scrolled * -0.3;
            hero.style.backgroundPositionY = rate + 'px';
        });
    });

    // ============================================
    // COUNTER ANIMATION FOR STATS
    // ============================================
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-count') || element.textContent.replace(/\D/g, ''));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    };

    // Observe stat numbers
    const statNumbers = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => counterObserver.observe(num));

    // ============================================
    // RIPPLE EFFECT FOR BUTTONS
    // ============================================
    const createRipple = (event) => {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
        circle.classList.add('ripple');

        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }

        button.appendChild(circle);
    };

    document.querySelectorAll('.button, button').forEach(button => {
        button.addEventListener('click', createRipple);
    });

    // ============================================
    // HOVER TILT EFFECT FOR CARDS
    // ============================================
    const tiltCards = document.querySelectorAll('.info-card, .team-member, .stat-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ============================================
    // TYPING EFFECT FOR HERO TEXT
    // ============================================
    const typeWriter = (element, text, speed = 50) => {
        let i = 0;
        element.textContent = '';

        const type = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        };

        type();
    };

    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    const createBackToTop = () => {
        const btn = document.createElement('button');
        btn.innerHTML = '↑';
        btn.id = 'back-to-top';
        btn.setAttribute('aria-label', 'Back to top');
        btn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            color: white;
            border: none;
            cursor: pointer;
            font-size: 1.5rem;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 9999;
            box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
        `;

        document.body.appendChild(btn);

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                btn.style.opacity = '1';
                btn.style.visibility = 'visible';
            } else {
                btn.style.opacity = '0';
                btn.style.visibility = 'hidden';
            }
        });

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-5px) scale(1.1)';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0) scale(1)';
        });
    };

    // ============================================
    // ACCORDION SMOOTH ANIMATION
    // ============================================
    document.querySelectorAll('.accordion').forEach(accordion => {
        const summary = accordion.querySelector('summary');
        const content = accordion.querySelector('ul, p, div:not(summary)');

        if (summary && content) {
            summary.addEventListener('click', (e) => {
                e.preventDefault();

                if (accordion.open) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    requestAnimationFrame(() => {
                        content.style.maxHeight = '0';
                        content.style.opacity = '0';
                    });

                    setTimeout(() => {
                        accordion.open = false;
                    }, 300);
                } else {
                    accordion.open = true;
                    content.style.maxHeight = '0';
                    content.style.opacity = '0';

                    requestAnimationFrame(() => {
                        content.style.maxHeight = content.scrollHeight + 'px';
                        content.style.opacity = '1';
                    });
                }
            });
        }
    });

    // ============================================
    // IMAGE LAZY LOADING
    // ============================================
    const lazyImages = document.querySelectorAll('img[data-src]');

    const lazyLoad = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('loaded');
                lazyLoad.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => lazyLoad.observe(img));

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
        }

        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // INITIALIZE
    // ============================================
    createScrollIndicator();
    createBackToTop();

    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-on-scroll.revealed {
            opacity: 1;
            transform: translateY(0);
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            transform: scale(0);
            animation: ripple-effect 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-effect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .accordion ul, .accordion p {
            transition: max-height 0.3s ease, opacity 0.3s ease;
            overflow: hidden;
        }
        
        img.loaded {
            animation: fadeIn 0.5s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        #header.scroll-down {
            transform: translateY(-100%);
            transition: transform 0.3s ease;
        }
        
        #header.scroll-up {
            transform: translateY(0);
            transition: transform 0.3s ease;
        }
    `;
    document.head.appendChild(style);

    console.log('K3 Garment Interactive JS loaded successfully!');
});