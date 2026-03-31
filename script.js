document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 2. Navbar Scroll Effect (Compact on scroll)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Contact Form Submission Handler (Mockup Behavior)
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.innerText;
            
            // Loading state
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            // Simulate Network Request
            setTimeout(() => {
                formStatus.style.color = 'green';
                formStatus.innerText = '✓ Thank you! We have received your request and will contact you shortly.';
                
                // Reset form
                contactForm.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    formStatus.innerText = '';
                }, 5000);
            }, 1500);
        });
    }
});
