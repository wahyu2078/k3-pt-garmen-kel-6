/**
 * P3K Page Interactive Accordion
 * Handles click events for expanding/collapsing emergency items
 */

(function($) {
    'use strict';

    // When document is ready
    $(document).ready(function() {
        console.log('P3K script loaded');
        
        // Bind click event to emergency headers
        $('.emergency-header').on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            var $item = $(this).closest('.emergency-item');
            var $content = $item.find('.emergency-content');
            var isActive = $item.hasClass('active');

            // Close all items
            $('.emergency-item').removeClass('active');
            $('.emergency-content').stop().css('max-height', '0');

            // Open clicked item if it wasn't active
            if (!isActive) {
                $item.addClass('active');
                var maxHeight = $content[0].scrollHeight + 50;
                $content.stop().animate({
                    'max-height': maxHeight + 'px'
                }, 400);

                // Scroll to item
                $('html, body').animate({
                    scrollTop: $item.offset().top - 180
                }, 600);
            }
        });

        // Handle enter/space key on header
        $('.emergency-header').on('keypress', function(e) {
            if (e.keyCode === 13 || e.keyCode === 32) {
                e.preventDefault();
                $(this).click();
            }
        });

        // Make headers focusable
        $('.emergency-header').attr('tabindex', '0');
    });

})(jQuery);