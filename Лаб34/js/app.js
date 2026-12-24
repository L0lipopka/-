$(window).on('load', function(){
    initMobileMenu();
    initMenuNavigation();
    initPopup();
    initScrollUpButton();
    initSubscribeForm();
});

$(window).on('scroll', function() {
    toggleScrollUpButton();
});

function toggleScrollUpButton() {
    var TOP_OFFSET = 0;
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

function initMenuNavigation() {
    var $menu = $('#menuContainer');
    var $mobileBar = $('.mobile_menu_background');

    $menu.find('.menu_link').on('click', function(event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !$.fn.scrollTo) {
            return;
        }

        var target = document.getElementById(this.hash.slice(1));
        if (!target) {
            return;
        }

        event.preventDefault();
        $menu.removeClass('active');
        $('#menuButton').removeClass('active');

        if (window.location.hash !== this.hash) {
            window.history.pushState(null, '', this.hash);
        }

        var duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600;
        var headerHeight = $mobileBar.is(':visible') ? $mobileBar.outerHeight() : 0;
        $(window).stop().scrollTo(target, duration, {
            axis: 'y',
            offset: { top: -headerHeight },
            interrupt: true
        });
    });
}

function initPopup() {
    $('#subscribePopupButton').click(function() {
        $('#overlay').addClass('visible');
        $('#popupWindow').addClass('visible');
    });

    $('#closeButton').click(function() {
        $('#overlay').removeClass('visible');
        $('#popupWindow').removeClass('visible');
    });

    $('#popupWindow').click(function(event){
        if (event.target.id == 'popupWindow') {
            $('#overlay').removeClass('visible');
            $('#popupWindow').removeClass('visible');
        }
    });
}

function initScrollUpButton() {
    $('#scrollUpArrow').click(function() {
        var topOffset = $('#about').offset().top;   
        $('html').animate({
            scrollTop: topOffset
        }, 1000);
    });
}

function initSubscribeForm() {
    var $emailField = $('#emailField');
    var $errorMessage = $('#errorMessage');

    $('#subscribeForm').on('submit', function(event) {
        if ($emailField.val().trim() === '') {
            event.preventDefault();
            $emailField.addClass('error').attr('aria-invalid', 'true');
            $errorMessage.removeClass('hidden');
        }
    });

    $emailField.on('focus click input', function() {
        $emailField.removeClass('error').removeAttr('aria-invalid');
        $errorMessage.addClass('hidden');
    });
}
