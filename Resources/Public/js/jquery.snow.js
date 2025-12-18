/**
 * A simple jQuery snow plugin (fixed version for at_xmas extension)
 *
 * @version 2.1 (Fixed for TYPO3 Xmas Extension)
 * @author Adapted by ChatGPT
 * @requires jQuery
 *
 * Features:
 *  - Snowflakes fall from full screen width
 *  - No overflow scrollbars added
 *  - Snow stays above all content, not below footer
 *  - Clean removal of flakes outside viewport
 */

(function ($) {

    $.fn.snow = function (userSettings) {

        var defaults = {
            minSize: 10,
            maxSize: 50,
            fallTimeMultiplier: 20,
            fallTimeDifference: 10000,
            spawnInterval: 400,
            direction: 270,
            target: $('body'),
            elements: []
        };

        var settings = $.extend({}, defaults, userSettings);

        // --- Create snow container once ---
        if ($('.xmas-snow-container').length === 0) {
            $('body').append('<div class="xmas-snow-container"></div>');
        }
        var snowContainer = $('.xmas-snow-container');

        // Style fixed container overlay
        snowContainer.css({
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 9
        });

        // Use the overlay container as the target
        settings.target = snowContainer;

        var $element = $('<div class="flake" />').css({
            position: 'absolute',
            top: '-50px'
        }).html('');

        // Helper to map a range
        var remapRange = function (val, r1s, r1e, r2s, r2e) {
            return r2s + (val - r1s) * (r2e - r2s) / (r1e - r1s);
        };

        // --- Start interval for flakes ---
        setInterval(function () {

            if (settings.elements.length === 0) return;

            var targetWidth = $(window).width();
            var targetHeight = $(window).height();

            // Random icon element
            var currentElement = settings.elements[Math.floor(Math.random() * settings.elements.length)];

            // Skip if inactive or undefined
            if (!currentElement || !currentElement.html || !currentElement.color) return;

            var opacity = 0.5 + Math.random() * 0.5;
            var zIndex = remapRange(opacity, 0.5, 1, -1000, -900);
            var sizeFlake = settings.minSize + Math.random() * (settings.maxSize - settings.minSize);
            var fallTime = targetHeight * settings.fallTimeMultiplier + Math.random() * settings.fallTimeDifference;

            // --- Start & End positions ---
            var spawnPos = {
                x: Math.random() * targetWidth,
                y: -50
            };
            var endPos = {
                x: spawnPos.x + (Math.random() * 100 - 50),
                y: targetHeight + 50
            };

            // --- Create flake ---
            $element
                .clone()
                .html(currentElement.html)
                .appendTo(settings.target)
                .css({
                    left: spawnPos.x,
                    top: spawnPos.y,
                    opacity: opacity,
                    fontSize: sizeFlake + 'px',
                    width: sizeFlake,
                    height: sizeFlake,
                    color: currentElement.color,
                    zIndex: zIndex
                })
                .animate(
                    {
                        top: endPos.y,
                        left: endPos.x,
                        opacity: 1
                    },
                    fallTime,
                    'linear',
                    function () {
                        // Fade out and remove after animation
                        $(this).fadeOut('fast', function () {
                            $(this).remove();
                        });
                    }
                );

            // Cleanup invisible flakes occasionally
            $('.xmas-snow-container .flake').each(function () {
                var top = parseInt($(this).css('top'));
                if (top > $(window).height() + 100) {
                    $(this).remove();
                }
            });

        }, settings.spawnInterval);
    };

})(jQuery);
