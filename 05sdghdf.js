
$(document).ready(function() {
    $("#mycanvas").click(function() {
        $("#welcomeDiv").show()
    })
});


$(document).ready(function() {
    $("#mycanvas").click(function() {
        $("#poptxt").show()
    })
});
$(document).ready(function() {
    $("#cross").click(function() {
        $("#poptxt").show()
    })
});


$(document).ready(function() {
    $("#mycanvas").click(function() {
        $("#footer").show()
    })
});


$(document).ready(function() {
    $("body").mouseover(function() {
        $("#poptxt").show()
    })
});


var isNS = "Netscape" == navigator.appName ? 1 : 0;
"Netscape" == navigator.appName && document.captureEvents(Event.MOUSEDOWN || Event.MOUSEUP);

function mischandler() {
    return !1
}

function mousehandler(a) {
    a = isNS ? a : event;
    a = isNS ? a.which : a.button;
    if (2 == a || 3 == a) return !1
}
document.oncontextmenu = mischandler;
document.onmousedown = mousehandler;
document.onmouseup = mousehandler;


document.onkeydown = function(a) {
    return !1
};

// Chrome 151: document.attachEvent removed. Use addEventListener instead.
if (document.attachEvent) {
    document.attachEvent("onkeydown", win_onkeydown_handler);
} else {
    document.addEventListener("keydown", win_onkeydown_handler, true);
}

function win_onkeydown_handler(e) {
    e = e || window.event;
    if (e.keyCode === 116 || e.key === 'F5') {
        if (e.preventDefault) e.preventDefault();
        if (e.stopPropagation) e.stopPropagation();
        e.returnValue = !1;
        e.keyCode = 0;
        return !1;
    }
    if (e.keyCode === 27 || e.key === 'Escape') {
        if (e.preventDefault) e.preventDefault();
        if (e.stopPropagation) e.stopPropagation();
        e.returnValue = !1;
        e.keyCode = 0;
        return !1;
    }
}


$(document).ready(function() {
    $("#chat").delay(600).fadeIn(100)
});

