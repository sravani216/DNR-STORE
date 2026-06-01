document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // MOBILE NAVIGATION DRAWER CONTROLLER
    // ==========================================================================
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            // Toggles the mobile view open or closed
            navMenu.classList.toggle('mobile-active');
            hamburgerBtn.classList.toggle('open');
            
            // Prevents the background page from scrolling while menu is open
            if (navMenu.classList.contains('mobile-active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });

        // Automatically closes the menu if a user clicks a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('mobile-active');
                hamburgerBtn.classList.remove('open');
                document.body.style.overflow = 'auto';
            });
        });
    }
});