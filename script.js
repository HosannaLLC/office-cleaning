document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling with offset for the locked header
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 90, // Navbar height offset
                    behavior: 'smooth'
                });
            }
        });
    });
});