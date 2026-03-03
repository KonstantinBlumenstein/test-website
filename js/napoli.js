document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link, .footer-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Offset for sticky header
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Simple click handler for "Book Now" buttons
    const bookButtons = document.querySelectorAll('.btn-primary');

    bookButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Thank you for your interest! Booking for the Napoli Pizza Elite class will open soon.');
        });
    });
});
