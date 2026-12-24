$(window).on('load', function(){
    initMobileMenu();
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
