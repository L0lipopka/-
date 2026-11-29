document.addEventListener('DOMContentLoaded', function() {
    
    var promoWrapper = document.getElementById('promoWrapper');
    var modal = document.getElementById('ageModal');
    var ageInput = document.getElementById('userAgeInput');
    var submitBtn = document.getElementById('submitAgeButton');

    function applyTheme(age) {
        promoWrapper.classList.remove('aquapark', 'club');
        
        if (age < 16) {
            promoWrapper.classList.add('aquapark');
        } else if (age >= 16 && age <= 35) {
            promoWrapper.classList.add('club');
        }
    }

    var savedAge = localStorage.getItem('sellyUserAge');

    if (savedAge) {
        applyTheme(parseInt(savedAge, 10));
    } else {
        setTimeout(function() {
            modal.classList.add('show');
            ageInput.focus();
        }, 1000);
    }

    submitBtn.addEventListener('click', function() {
        var ageValue = parseInt(ageInput.value, 10);

        if (!isNaN(ageValue) && ageValue > 0) {
            applyTheme(ageValue);
            localStorage.setItem('sellyUserAge', ageValue);
            modal.classList.remove('show');
        } else {
            ageInput.style.borderColor = 'red';
            setTimeout(function() {
                ageInput.style.borderColor = '#ccc';
            }, 1500);
        }
    });

    ageInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            submitBtn.click();
        }
    });
    
    var showAllBtn = document.getElementById('showAllFeedbacks');
    var hiddenFeedbacks = document.getElementById('hiddenFeedbacks');
    
    if (showAllBtn && hiddenFeedbacks) {
        showAllBtn.addEventListener('click', function() {
            if (hiddenFeedbacks.classList.contains('hidden')) {
                hiddenFeedbacks.classList.remove('hidden');
                showAllBtn.innerText = 'Скрыть отзывы';
            } else {
                hiddenFeedbacks.classList.add('hidden');
                showAllBtn.innerText = 'Все отзывы';
            }
        });
    }
});