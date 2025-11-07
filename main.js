document.addEventListener('DOMContentLoaded', () => {

    const modeToggle = document.getElementById('mode-toggle');
    const body = document.body;
    const currentTheme = localStorage.getItem('theme');

    function updateToggleIcon(isDarkMode) {
        modeToggle.innerHTML = isDarkMode ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>'; 
    }


    if (currentTheme) {
        body.classList.add(currentTheme);
        updateToggleIcon(currentTheme === 'dark-mode');
    } else {

        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
            updateToggleIcon(true);
        }
    }


    modeToggle.addEventListener('click', () => {
        const isDarkMode = !body.classList.contains('dark-mode');
        body.classList.toggle('dark-mode', isDarkMode);
        localStorage.setItem('theme', isDarkMode ? 'dark-mode' : 'light-mode');
        updateToggleIcon(isDarkMode);
    });


    const sr = ScrollReveal({
        distance: '60px',
        duration: 1000,
        easing: 'cubic-bezier(.5, 0, 0, 1)',
        reset: false 
    });


    sr.reveal('.profile-card', {
        origin: 'top', 
        delay: 200     
    });

    sr.reveal('.section h2', {
        origin: 'left', 
        interval: 100 
    });

    sr.reveal('.grid-layout .card', {
        origin: 'bottom', 
        interval: 150,    
        distance: '40px'
    });


    sr.reveal('footer', {
        origin: 'bottom',
        delay: 100
    });
});