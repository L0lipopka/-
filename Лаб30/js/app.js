var titleText = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';

var promoTitle = document.getElementById('promoTitle');
promoTitle.innerText = titleText;

document.addEventListener('DOMContentLoaded', function () {
    var showAllFeedbacks = document.getElementById('showAllFeedbacks');
    var hiddenFeedbacks = document.getElementById('hiddenFeedbacks');

    if (!showAllFeedbacks || !hiddenFeedbacks) return;

    showAllFeedbacks.addEventListener('click', function () {
        showAllFeedbacks.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        showAllFeedbacks.style.opacity = '0';
        showAllFeedbacks.style.transform = 'scale(0.95)';
        showAllFeedbacks.disabled = true;

        setTimeout(function () {
            showAllFeedbacks.style.display = 'none';
        }, 250);

        hiddenFeedbacks.classList.remove('hidden');

        requestAnimationFrame(function () {
            hiddenFeedbacks.classList.add('reveal');
        });
    });
});