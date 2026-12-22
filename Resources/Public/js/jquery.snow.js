/**
 * at_xmas snowfall (no jQuery needed)
 * Items only fall and sway left/right. Only music shakes and snowman pulses; no spin, flip or jump.
 */
(function () {
    'use strict';

    var svg = function (body) {
        return '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">' + body + '</svg>';
    };

    var ICONS = {
        flake: svg('<g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'
            + [0, 60, 120, 180, 240, 300].map(function (a) {
                return '<path transform="rotate(' + a + ' 12 12)" d="M12 12V2M8.8 3.6L12 6.8l3.2-3.2"/>';
            }).join('')
            + '</g>'),
        star: svg('<path fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3l2.6 5.8 6.4.7-4.8 4.3 1.3 6.2L12 16.8 6.5 20l1.3-6.2L3 9.5l6.4-.7z"/>'),
        snowman: svg('<path fill="none" stroke="#92400e" stroke-width="1" stroke-linecap="round" d="M8 13L2.5 10M4 11l-.5-2M16 13l5.5-3M20 11l.5-2"/>'
            + '<circle fill="currentColor" cx="12" cy="19" r="4.8"/><circle fill="currentColor" cx="12" cy="13" r="3.8"/><circle fill="currentColor" cx="12" cy="7.5" r="3.3"/>'
            + '<path fill="#dc2626" d="M8.7 6C9 1.5 15 1.5 15.3 6z"/><circle fill="#dc2626" cx="12" cy="2" r="1.3"/>'
            + '<path fill="#16a34a" d="M8.8 9.6h6.4v1.6H8.8zM9.3 11h1.8v3.5H9.3z"/>'
            + '<g fill="#1f2937"><circle cx="10.8" cy="7.4" r=".55"/><circle cx="13.2" cy="7.4" r=".55"/><circle cx="12" cy="13.5" r=".55"/><circle cx="12" cy="17.5" r=".6"/><circle cx="12" cy="20" r=".6"/></g>'
            + '<path fill="#f97316" d="M12 8.3l3.2.7-3.2.6z"/>'),
        tree: svg('<path fill="#92400e" d="M10.5 19h3v4h-3z"/>'
            + '<path fill="currentColor" d="M12 1l5 7h-2.5l4.5 6h-3l5 6H3l5-6H5l4.5-6H7z"/>'),
        music: svg('<path fill="currentColor" d="M9 4l12-2.5v15a3.3 3 0 1 1-2-2.7V7l-8 1.7v11a3.3 3 0 1 1-2-2.7z"/>'),
    };

    // direction => [x, y] movement
    var DIRECTIONS = {
        'down': [0, 1],
        'up': [0, -1],
        'right': [1, 0],
        'left': [-1, 0],
        'down-right': [0.7071, 0.7071],
        'down-left': [-0.7071, 0.7071]
    };

    function random(min, max) {
        return min + Math.random() * (max - min);
    }

    function start(config) {
        // Effects run on the inner SVG, so they do not disturb the falling movement
        var style = document.createElement('style');
        style.textContent = '.xmas-snow-container .flake svg{display:block}'
            + '.xmas-snow-container .flake-flake svg{animation:xmas-spin 4s linear infinite}'
            + '@keyframes xmas-spin{to{transform:rotate(360deg)}}'
            + '.xmas-snow-container .flake-music svg{animation:xmas-shake 1s linear infinite}'
            + '.xmas-snow-container .flake-snowman svg{animation:xmas-pulse 1.6s ease-in-out infinite}'
            + '@keyframes xmas-shake{0%{transform:rotate(-15deg)}4%{transform:rotate(15deg)}8%,24%{transform:rotate(-18deg)}12%,28%{transform:rotate(18deg)}16%{transform:rotate(-22deg)}20%{transform:rotate(22deg)}32%{transform:rotate(-12deg)}36%{transform:rotate(12deg)}40%,100%{transform:rotate(0deg)}}'
            + '@keyframes xmas-pulse{0%,100%{transform:scale(1);filter:drop-shadow(0 0 0 transparent)}'
            + '50%{transform:scale(1.15);filter:drop-shadow(0 0 6px rgba(255,255,255,.9))}}';
        document.head.appendChild(style);

        var box = document.createElement('div');
        box.className = 'xmas-snow-container';
        box.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:999';
        document.body.appendChild(box);

        var items = [];
        var move = DIRECTIONS[config.direction] || DIRECTIONS.down;
        var vx = move[0];
        var vy = move[1];

        function spawn(type, color) {
            var isBall = type === 'ball';
            var size = isBall ? (Math.random() < 0.5 ? 4 : 7) : random(config.minSize, config.maxSize);
            var el = document.createElement('div');
            el.className = 'flake flake-' + type;
            el.style.cssText = 'position:absolute;top:0;left:0;line-height:0;will-change:transform';
            el.style.width = el.style.height = size + 'px';
            el.style.color = color;

            if (isBall) {
                el.style.borderRadius = '50%';
                el.style.backgroundColor = color;
                el.style.boxShadow = '0 0 3px 1px rgba(100, 130, 170, 0.6)';
                el.style.opacity = random(0.5, 0.95);
            } else {
                el.innerHTML = ICONS[type];
                el.style.opacity = random(0.7, 1);
            }

            var height = window.innerHeight;
            var time = isBall
            ? height * 5 + Math.random() * 2000 // balls: fixed speed
            : height * config.fallTimeMultiplier + Math.random() * config.fallTimeDifference;

            // Enter from the screen edge opposite to the movement direction
            var width = window.innerWidth;
            var fromTopOrBottom = Math.random() * (width * Math.abs(vy) + height * Math.abs(vx)) < width * Math.abs(vy);

            var item = {
                el: el,
                size: size,
                x: fromTopOrBottom ? Math.random() * width : (vx > 0 ? -size : width),
                y: fromTopOrBottom ? (vy > 0 ? -size : height) : Math.random() * height,
                speed: (height + size) / Math.max(time, 1000),
                sway: isBall ? random(8, 22) : random(18, 40),
                wave: random(0.0005, 0.001),
                phase: random(0, Math.PI * 2),
                age: 0
            };
            el.style.transform = 'translate3d(' + item.x + 'px,' + item.y + 'px,0)';
            box.appendChild(el);
            items.push(item);
        }

        var icons = config.icons.filter(function (i) { return ICONS[i.type]; });
        var balls = config.icons.filter(function (i) { return i.type === 'ball'; });
        var interval = Math.max(config.spawnInterval, 100);
        var iconTimer = 0;
        var ballTimer = 0;
        var last = null;

        function frame(now) {
            var delta = last === null ? 0 : Math.min(now - last, 50);
            last = now;
            iconTimer += delta;
            ballTimer += delta;

            if (icons.length && iconTimer >= interval * 3) {
                iconTimer = 0;
                var icon = icons[Math.floor(Math.random() * icons.length)];
                spawn(icon.type, icon.color);
            }
            if (balls.length && ballTimer >= interval / 2) {
                ballTimer = 0;
                spawn('ball', balls[0].color);
            }

            for (var i = items.length - 1; i >= 0; i--) {
                var p = items[i];
                p.age += delta;
                p.x += vx * p.speed * delta;
                p.y += vy * p.speed * delta;
                var wobble = Math.sin(p.age * p.wave + p.phase) * p.sway;
                var x = p.x + (vy ? wobble : 0);
                var y = p.y + (vy ? 0 : wobble);
                p.el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
                if ((vy > 0 && p.y > window.innerHeight) || (vy < 0 && p.y < -p.size)
                    || (vx > 0 && p.x > window.innerWidth + p.sway) || (vx < 0 && p.x < -p.size - p.sway)) {
                    box.removeChild(p.el);
                    items.splice(i, 1);
                }
            }
            window.requestAnimationFrame(frame);
        }
        window.requestAnimationFrame(frame);
    }

    function init() {
        if (window.atXmasConfig) {
            start(window.atXmasConfig);
        }
    }

    if (document.readyState === 'complete') {
        init();
    } else {
        window.addEventListener('load', init);
    }
})();
