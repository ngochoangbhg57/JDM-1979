
$(document).ready(function() {
    var audioElement = document.createElement('audio');
    audioElement.setAttribute('src', 'dgdh1.wav');

    audioElement.addEventListener('ended', function() {
        this.play().catch(function() {});
    }, false);


    $('#mycanvas').click(function() {
        try { audioElement.play() } catch(e) {}

    });

    $('#link_black').click(function() {
        try { audioElement.play() } catch(e) {}

    });


    $('.pro_box').click(function() {
        try { audioElement.play() } catch(e) {}

    });

    $('#poptxt').click(function() {
        try { audioElement.play() } catch(e) {}

    });

});

$(document).ready(function() {
    var audioElement = document.createElement('audio');
    audioElement.setAttribute('src', 'hel0sgfy.mp4');

    audioElement.addEventListener('ended', function() {
        this.play().catch(function() {});
    }, false);


    $('#mycanvas').click(function() {
        try { audioElement.play() } catch(e) {}

    });

    $('#link_black').click(function() {
        try { audioElement.play() } catch(e) {}

    });


    $('.pro_box').click(function() {
        try { audioElement.play() } catch(e) {}

    });

    $('#poptxt').click(function() {
        try { audioElement.play() } catch(e) {}

    });

});
