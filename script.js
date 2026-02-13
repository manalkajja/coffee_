
 // Contact Form Submission
        const form = document.getElementById('contactForm');
        const alertMsg = document.getElementById('formAlert');

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alertMsg.textContent = "Thank you! Your message has been sent.";
            form.reset();
        });

        // Smooth scroll for navbar links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
            });
        });
  