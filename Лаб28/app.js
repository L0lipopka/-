document.addEventListener('DOMContentLoaded', function() {
    
    var promoTitle = document.getElementById('promoTitle');
    var modal = document.getElementById('nameModal');
    var nameInput = document.getElementById('userNameInput');
    var submitBtn = document.getElementById('submitNameButton');
    
    var defaultGreeting = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';

    function updateTitle(name) {
        promoTitle.innerText = 'Привет, ' + name + '! Добро пожаловать на сайт группы отелей Selly Hotels!';
    }

    var savedName = localStorage.getItem('sellyUserName');

    if (savedName) {
        updateTitle(savedName);
    } else {
        promoTitle.innerText = defaultGreeting;
        
        setTimeout(function() {
            modal.classList.add('show');
            nameInput.focus();
        }, 1000);
    }

    submitBtn.addEventListener('click', function() {
        var userName = nameInput.value.trim();

        if (userName !== '') {
            userName = userName.charAt(0).toUpperCase() + userName.slice(1);
            
            updateTitle(userName);
            modal.classList.remove('show');
            localStorage.setItem('sellyUserName', userName);
        } else {
            nameInput.style.borderColor = 'red';
            setTimeout(function() {
                nameInput.style.borderColor = '#ccc';
            }, 1500);
        }
    });

    nameInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            submitBtn.click();
        }
    });
});