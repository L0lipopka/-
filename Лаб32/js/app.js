$(window).on('load', function(){
    initMobileMenu();
    initSubscribePopup();
    $('#scrollUpArrow').on('click', function() {
        $('html').stop().animate({ scrollTop: 0 }, 400);
    });
});

$(window).on('scroll', function() {
    toggleScrollUpButton();
});

function toggleScrollUpButton() {
    var TOP_OFFSET = 400;
    if ($('html').scrollTop() > $(window).height() - TOP_OFFSET) {
        $('#scrollUpArrow').addClass('visible');
    }
    else {
        $('#scrollUpArrow').removeClass('visible');
    }
}

function initMobileMenu() {
    $('#menuButton').on('click', function() {
        $('#menuButton').toggleClass('active');
        $('#menuContainer').toggleClass('active');
    });
}

function initSubscribePopup() {
    var $openButton = $('#subscribePopupButton');
    var $popupWindow = $('#popupWindow');
    var $overlay = $('#overlay');
    var $popupLayers = $popupWindow.add($overlay);
    var $background = $popupWindow.siblings().not('#overlay, script, [inert]');
    var $closeButton = $('#closeButton');

    function closePopup() {
        $popupLayers.removeClass('visible');
        $background.removeAttr('inert');
        $openButton[0].focus();
    }

    $openButton.on('click', function() {
        $popupLayers.addClass('visible');
        $background.attr('inert', '');
        $closeButton[0].focus();
    });

    $closeButton.on('click', closePopup);
    $popupLayers.on('click', function(event) {
        if (event.target === this) {
            closePopup();
        }
    });

    $(document).on('keydown', function(event) {
        if (event.key === 'Escape' && $popupWindow.hasClass('visible')) {
            closePopup();
        }
    });
}
