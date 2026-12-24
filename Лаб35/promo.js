window.addEventListener('load', function() {
    setBodyLoaded();
});

function setBodyLoaded() {
    var body = document.getElementsByTagName('body')[0];
    body.classList.add('loaded');
}

function initMobileMenu() {
    var $toggle = $('.menu-toggle');
    var $pageContent = $('.hero, .partners');
    var mobileWidth = window.matchMedia('(max-width: 992px)');

    function setMenuOpen(isOpen) {
        $toggle.attr('aria-expanded', String(isOpen));
        $pageContent.prop('inert', isOpen);
    }

    $toggle.on('click', function() {
        setMenuOpen(this.getAttribute('aria-expanded') !== 'true');
    });

    $('#main-nav').on('click', 'a', function(event) {
        if ($toggle.attr('aria-expanded') !== 'true') {
            return;
        }

        setMenuOpen(false);
        if (this.getAttribute('href') === '#') {
            event.preventDefault();
            $toggle[0].focus();
        }
    });

    $(document).on('keydown', function(event) {
        if (event.key === 'Escape' && $toggle.attr('aria-expanded') === 'true') {
            setMenuOpen(false);
            $toggle[0].focus();
        }
    });

    mobileWidth.addEventListener('change', function(event) {
        if (!event.matches) {
            setMenuOpen(false);
        }
    });
}

initMobileMenu();
