document.addEventListener('DOMContentLoaded', () => {

    // Respect user accessibility preferences
    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    // Smooth scrolling for internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', event => {

            const href = anchor.getAttribute('href');

            // Ignore empty anchors and Bootstrap controls
            if (!href || href === '#' || anchor.hasAttribute('data-bs-toggle')) {
                return;
            }

            const target = document.getElementById(href.substring(1));

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        });
    });

    // Scroll reveal animations
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && !prefersReducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                root: null,
                threshold: 0.15,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        // Fallback for unsupported browsers or reduced motion
        revealElements.forEach(element => {
            element.classList.add('active');
        });
    }

    // Navbar shadow effect
    const navbar = document.querySelector('.navbar');

    if (navbar) {

        const updateNavbar = () => {
            navbar.style.boxShadow = window.scrollY > 50
                ? '0 5px 20px rgba(0, 0, 0, 0.1)'
                : '0 2px 10px rgba(0, 0, 0, 0.05)';
        };

        updateNavbar();

        window.addEventListener('scroll', updateNavbar, {
            passive: true
        });
    }
});

// Contact form validation and demonstration

document.addEventListener('DOMContentLoaded', () => {

    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (!contactForm || !formFeedback) return;

    contactForm.addEventListener('submit', event => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        formFeedback.textContent =
            'Formulário validado com sucesso! ' +
            'Esta é uma demonstração e nenhuma mensagem foi enviada.';

        formFeedback.classList.remove('d-none');

        contactForm.reset();
    });

    contactForm.addEventListener('input', () => {
        formFeedback.classList.add('d-none');
    });

});