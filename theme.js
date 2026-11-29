/* Fixed brand styling and a first-visit page animation. */
try {
    if (sessionStorage.getItem('auragreen-seen')) {
        document.documentElement.classList.add('seen');
    }
    sessionStorage.setItem('auragreen-seen', '1');
} catch (e) {
    /* Storage may be unavailable; the site remains usable. */
}

/* Load the heading font without holding up the page. */
(function () {
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;800&display=swap';
    font.media = 'print';
    font.addEventListener('load', function () {
        font.media = 'all';
    });
    document.head.appendChild(font);
})();
