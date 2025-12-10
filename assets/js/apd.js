/**
 * APD Page Interactive Accordion
 * Handles click events for expanding/collapsing APD items
 */

(function($) {
    'use strict';

    // When document is ready
    $(document).ready(function() {

        // Handle APD item header clicks
        $('.apd-header').on('click', function() {
            var $item = $(this).parent('.apd-item');
            var $content = $item.find('.apd-content');

            // Check if this item is already active
            var isActive = $item.hasClass('active');

            // Close all other items with smooth transition
            $('.apd-item').removeClass('active');
            $('.apd-content').css('max-height', '0');

            // If item wasn't active, open it
            if (!isActive) {
                $item.addClass('active');

                // Calculate actual content height for smooth animation
                var scrollHeight = $content[0].scrollHeight;
                $content.css('max-height', scrollHeight + 'px');

                // Smooth scroll to the item (optional, for better UX)
                $('html, body').animate({
                    scrollTop: $item.offset().top - 100
                }, 500);
            }
        });

        // Handle keyboard accessibility (Enter and Space keys)
        $('.apd-header').on('keypress', function(e) {
            if (e.which === 13 || e.which === 32) { // Enter or Space
                e.preventDefault();
                $(this).click();
            }
        });

        // Add keyboard focus styling
        $('.apd-header').attr('tabindex', '0');

        // Optional: Auto-close when clicking outside
        $(document).on('click', function(e) {
            if (!$(e.target).closest('.apd-item').length) {
                // Uncomment below to close all items when clicking outside
                // $('.apd-item').removeClass('active');
                // $('.apd-content').css('max-height', '0');
            }
        });

        // Handle window resize to recalculate heights
        var resizeTimer;
        $(window).on('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                $('.apd-item.active').each(function() {
                    var $content = $(this).find('.apd-content');
                    var scrollHeight = $content[0].scrollHeight;
                    $content.css('max-height', scrollHeight + 'px');
                });
            }, 250);
        });

    });

})(jQuery);