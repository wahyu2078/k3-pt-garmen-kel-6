/* Sticky Navigation Handler */

(function() {
    'use strict';

    var nav = document.getElementById('nav');
    if (!nav) return;

    var lastScrollTop = 0;
    var isSticky = false;

    function makeNavSticky() {
        if (!isSticky) {
            nav.style.position = 'fixed';
            nav.style.top = '0';
            nav.style.left = '0';
            nav.style.right = '0';
            nav.style.width = '100%';
            nav.style.zIndex = '9999';
            nav.style.background = 'rgba(28, 9, 32, 0.95)';
            nav.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.2)';
            nav.style.margin = '0';
            nav.style.padding = '1em 0 1em 0';
            nav.classList.add('sticky-active');
            isSticky = true;
        }
    }

    function handleScroll() {
        var currentScroll = window.pageYOffset || document.documentElement.scrollTop;

        // Apply sticky styling
        makeNavSticky();

        if (currentScroll > 10) {
            nav.classList.add('scrolled');
            nav.style.padding = '0.75em 0 0.75em 0';
            nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            nav.classList.remove('scrolled');
            nav.style.padding = '1em 0 1em 0';
            nav.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.2)';
        }

        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    }

    // Initial setup
    window.addEventListener('load', function() {
        makeNavSticky();

        // Add padding to page-wrapper to account for fixed nav
        var pageWrapper = document.getElementById('page-wrapper');
        if (pageWrapper) {
            pageWrapper.style.paddingTop = (nav.offsetHeight + 20) + 'px';
        }
    });

    // Listen to scroll events
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Handle window resize
    window.addEventListener('resize', function() {
        var pageWrapper = document.getElementById('page-wrapper');
        if (pageWrapper) {
            pageWrapper.style.paddingTop = (nav.offsetHeight + 20) + 'px';
        }
    });

})();