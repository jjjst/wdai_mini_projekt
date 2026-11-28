// zmiana motywu

const themeButton = document.getElementById('theme-toggle');

checkTheme();

themeButton.addEventListener('click', changeTheme);

function checkTheme() {
    const currTheme = localStorage.getItem('theme');
    if (currTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeButton.textContent = "Tryb jasny";
    }
}



function changeTheme() {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
        themeButton.textContent ="Tryb jasny";
    } else {
        localStorage.setItem('theme', 'light');
        themeButton.textContent ="Tryb ciemny";
    }
}


//  przycisk 'Czytaj dalej'

const posts = document.querySelectorAll('.post');

posts.forEach((post) => {
    const details = post.querySelector('.post-details');
    const button = post.querySelector('.read-more');

    button.addEventListener('click', () => {
        details.classList.toggle('show-more');
        if (details.classList.contains('show-more')) {
            button.textContent = 'Zwiń';
        } else {
            button.textContent = 'Czytaj dalej...';
        }
    });
});
