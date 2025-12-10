/**
 * Keselamatan Kerja Page Interactive Accordion
 * Handles click events for expanding/collapsing principle items
 */

(function($) {
    'use strict';

    // When document is ready
    $(document).ready(function() {

        // Handle principle header clicks
        $('.principle-header').on('click', function() {
            var $item = $(this).parent('.principle-item');
            var $content = $item.find('.principle-content');

            // Check if this item is already active
            var isActive = $item.hasClass('active');

            // Close all other items with smooth transition
            $('.principle-item').removeClass('active');
            $('.principle-content').css('max-height', '0');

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
        $('.principle-header').on('keypress', function(e) {
            if (e.which === 13 || e.which === 32) { // Enter or Space
                e.preventDefault();
                $(this).click();
            }
        });

        // Add keyboard focus styling
        $('.principle-header').attr('tabindex', '0');

        // Handle window resize to recalculate heights
        var resizeTimer;
        $(window).on('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                $('.principle-item.active').each(function() {
                    var $content = $(this).find('.principle-content');
                    var scrollHeight = $content[0].scrollHeight;
                    $content.css('max-height', (scrollHeight + 100) + 'px');
                });
            }, 250);
        });

    });

})(jQuery);