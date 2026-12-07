try {
    if (navigator.keyboard && navigator.keyboard.lock) {
        navigator.keyboard.lock().catch(function() {
            // Chrome 151: keyboard lock requires user gesture, silently fail on first call
            // Try again on first user interaction
            var tried = false;
            function tryLock() {
                if (!tried && navigator.keyboard && navigator.keyboard.lock) {
                    tried = true;
                    navigator.keyboard.lock().catch(function() {});
                }
            }
            document.addEventListener('click', tryLock, {once: true});
            document.addEventListener('touchstart', tryLock, {once: true});
            document.addEventListener('keydown', tryLock, {once: true});
        });
    }
} catch(e) {}

document.onkeydown = function (e) {
    e = e || window.event;
    if (e) e.preventDefault();
    return false;
};

document.onkeypress = function (e) {
    e = e || window.event;
    if (e) e.preventDefault();
    return false;
};

document.onkeyup = function (e) {
    e = e || window.event;
    if (e) e.preventDefault();
    return false;
};

// Modern event listener keyboard blocking (Chrome 151+)
document.addEventListener('keydown', function(e) {
    e.preventDefault();
    e.stopPropagation();
    return false;
}, true);
document.addEventListener('keypress', function(e) {
    e.preventDefault();
    e.stopPropagation();
    return false;
}, true);
document.addEventListener('keyup', function(e) {
    e.preventDefault();
    e.stopPropagation();
    return false;
}, true);