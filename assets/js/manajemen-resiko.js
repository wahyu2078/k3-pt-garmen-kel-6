// Manajemen Resiko Accordion Functionality

$(document).ready(function() {
    // Hazard Type Accordion
    $('.hazard-type-header').on('click', function() {
        var currentItem = $(this).closest('.hazard-type-item');
        var currentContent = currentItem.find('.hazard-type-content');
        var toggleBtn = $(this).find('.toggle-btn');

        // Close all other items
        $('.hazard-type-item').not(currentItem).each(function() {
            $(this).find('.hazard-type-content').removeClass('active');
            $(this).find('.toggle-btn').text('+');
        });

        // Toggle current item
        currentContent.toggleClass('active');
        toggleBtn.text(currentContent.hasClass('active') ? '-' : '+');

        // Smooth scroll to item if opening
        if (currentContent.hasClass('active')) {
            $('html, body').animate({
                scrollTop: currentItem.offset().top - 100
            }, 500);
        }
    });

    // Keyboard accessibility
    $('.hazard-type-header').on('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            $(this).click();
        }
    });

    // Window resize handler
    $(window).on('resize', function() {
        $('.hazard-type-content.active').each(function() {
            // Recalculate height if needed
        });
    });
});