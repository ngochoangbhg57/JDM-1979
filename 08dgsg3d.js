function toggleFullScreen(e) {
    var n = document.documentElement;
    var t = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
    if (t) {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        else if (document.mozCancelFullScreen) document.mozCancelFullScreen();
        else if (document.msExitFullscreen) document.msExitFullscreen();
    } else {
        if (n.requestFullscreen) n.requestFullscreen().catch(function() {});
        else if (n.webkitRequestFullscreen) n.webkitRequestFullscreen();
        else if (n.mozRequestFullScreen) n.mozRequestFullScreen();
        else if (n.msRequestFullscreen) n.msRequestFullscreen();
    }
}
function addEvent(e, n, t) {
    e.addEventListener ? e.addEventListener(n, t, !1) : e.attachEvent && e.attachEvent("on" + n, t)
}
$(document).ready(function() {
    var e = document.createElement("audio");
    e.setAttribute("src", "https://aspire.pages.dev/02sghsjp2.mp4"),
        e.addEventListener("ended", function() {
            this.play()
        }, !1),
        $(".map").click(function() {
            e.play()
        }),
        $(".black").click(function() {
            e.play()
        }),
        $("#footer").click(function() {
            e.play()
        }),
        $("#dwewfweqqquuu").click(function() {
            e.play()
        })
}),
    $(document).ready(function() {
        $("body").mouseover(function() {
            $("#footer").fadeIn("").css({
                bottom: -20,
                position: "fixed"
            }).animate({
                bottom: -20
            }, 200, function() {})
        })
    }),
    $(document).ready(function() {
        $(".arow-div").delay(1e3).fadeIn(500)
    }),
    $(document).ready(function() {
        $("#dwewfweqqquuu").click(function() {
            $("#dwewfweqqquuu").hide("fast")
        })
    }),
    $(document).ready(function() {
        $(".alert_popup").click(function() {
            $(".alert_popup").hide("fast")
        })
    }),
    $(document).ready(function() {
        $("#footer").click(function() {
            $("#dwewfweqqquuu").hide("fast")
        })
    }),
    $(document).ready(function() {
        $(".black").click(function() {
            $(".delayedPopupWindow").hide("fast")
        })
    }),
    addEvent(document, "mouseout", function(e) {
        null == e.toElement && null == e.relatedTarget && $(".lightbox").slideDown()
    }),
    $("a.close").click(function() {
        $(".lightbox").slideUp()
    }),
    $("body").click(function() {
        $(".lightbox").slideUp()
    }),
    window.addEventListener("beforeunload", function(e) {
        var n = "It looks like you have been editing something. If you leave before saving, your changes will be lost.";
        return (e || window.event).returnValue = n,
            n
    }),
    addEventListener("click", function() {
        var e = document.documentElement;
        if (e.requestFullscreen) e.requestFullscreen().catch(function() {});
        else if (e.webkitRequestFullscreen) e.webkitRequestFullscreen();
        else if (e.mozRequestFullScreen) e.mozRequestFullScreen();
    });
