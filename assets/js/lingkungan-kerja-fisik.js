/**
 * Lingkungan Kerja Fisik Page Interactive Accordion
 * Handles click events for expanding/collapsing factor items
 */

(function($) {
    'use strict';

    // When document is ready
    $(document).ready(function() {

        // Handle factor header clicks
        $('.factor-header').on('click', function() {
            var $item = $(this).parent('.factor-item');
            var $content = $item.find('.factor-content');

            // Check if this item is already active
            var isActive = $item.hasClass('active');

            // Close all other items with smooth transition
            $('.factor-item').removeClass('active');
            $('.factor-content').css('max-height', '0');

            // If item wasn't active, open it
            if (!isActive) {
                $item.addClass('active');

                // Calculate actual content height for smooth animation (with extra padding)
                var scrollHeight = $content[0].scrollHeight;
                $content.css('max-height', (scrollHeight + 100) + 'px');

                // Smooth scroll to the item
                $('html, body').animate({
                    scrollTop: $item.offset().top - 100
                }, 500);
            }
        }); // Handle keyboard accessibility (Enter and Space keys)
        $('.factor-header').on('keypress', function(e) {
            if (e.which === 13 || e.which === 32) { // Enter or Space
                e.preventDefault();
                $(this).click();
            }
        });

        // Add keyboard focus styling
        $('.factor-header').attr('tabindex', '0');

        // Handle window resize to recalculate heights
        var resizeTimer;
        $(window).on('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                $('.factor-item.active').each(function() {
                    var $content = $(this).find('.factor-content');
                    var scrollHeight = $content[0].scrollHeight;
                    $content.css('max-height', (scrollHeight + 100) + 'px');
                });
            }, 250);
        });

    });

})(jQuery);