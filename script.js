/**
 * DigiCraft Solutions - Script principal
 * Site e-commerce spécialisé dans le numérique
 */

// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', function() {
    // Navigation mobile
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    
    if (burger) {
        burger.addEventListener('click', function() {
            nav.classList.toggle('active');
            burger.classList.toggle('toggle');
        });
    }

    // Animation du burger menu
    function toggleBurger() {
        const lines = document.querySelectorAll('.burger div');
        if (lines.length === 3) {
            lines[0].classList.toggle('line1-active');
            lines[1].classList.toggle('line2-active');
            lines[2].classList.toggle('line3-active');
        }
    }

    if (burger) {
        burger.addEventListener('click', toggleBurger);
    }

    // Filtrage des produits dans la page services
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (filterButtons.length > 0 && productCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Retirer la classe active de tous les boutons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');

                const filterValue = this.getAttribute('data-filter');

                productCards.forEach(card => {
                    if (filterValue === 'all') {
                        card.style.display = 'block';
                    } else {
                        if (card.getAttribute('data-category') === filterValue) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
    }

    // Gestion des FAQ (accordéon)
    const faqQuestions = document.querySelectorAll('.faq-question');

    if (faqQuestions.length > 0) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const faqItem = this.parentElement;
                faqItem.classList.toggle('active');
            });
        });
    }

    // Validation du formulaire de contact
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des valeurs du formulaire
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();
            const privacy = document.getElementById('privacy').checked;
            
            // Validation simple
            let isValid = true;
            let errorMessage = '';
            
            if (name === '') {
                isValid = false;
                errorMessage += 'Le nom est requis.\n';
            }
            
            if (email === '') {
                isValid = false;
                errorMessage += 'L\'email est requis.\n';
            } else if (!isValidEmail(email)) {
                isValid = false;
                errorMessage += 'Veuillez entrer un email valide.\n';
            }
            
            if (subject === '') {
                isValid = false;
                errorMessage += 'Le sujet est requis.\n';
            }
            
            if (message === '') {
                isValid = false;
                errorMessage += 'Le message est requis.\n';
            }
            
            if (!privacy) {
                isValid = false;
                errorMessage += 'Vous devez accepter la politique de confidentialité.\n';
            }
            
            if (isValid) {
                // Simulation d'envoi de formulaire (dans un projet réel, on utiliserait AJAX)
                alert('Votre message a été envoyé avec succès! Nous vous répondrons dans les plus brefs délais.');
                contactForm.reset();
            } else {
                alert('Veuillez corriger les erreurs suivantes:\n' + errorMessage);
            }
        });
    }

    // Fonction de validation d'email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Animation au scroll
    function revealOnScroll() {
        const elements = document.querySelectorAll('.service-card, .feature, .testimonial, .product-card, .payment-card, .process-step');
        const windowHeight = window.innerHeight;
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementPosition < windowHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    }

    // Ajouter la classe CSS pour l'animation
    const style = document.createElement('style');
    style.innerHTML = `
        .service-card, .feature, .testimonial, .product-card, .payment-card, .process-step {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .service-card.visible, .feature.visible, .testimonial.visible, .product-card.visible, .payment-card.visible, .process-step.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // Appliquer l'animation au chargement et au scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // Slider de témoignages automatique
    const testimonialSlider = document.querySelector('.testimonials-slider');
    
    if (testimonialSlider && testimonialSlider.children.length > 1) {
        let scrollAmount = 0;
        const testimonialWidth = testimonialSlider.querySelector('.testimonial').offsetWidth + 30; // 30px de gap
        const maxScroll = testimonialSlider.scrollWidth - testimonialSlider.clientWidth;
        
        function autoScroll() {
            scrollAmount += testimonialWidth;
            
            if (scrollAmount > maxScroll) {
                scrollAmount = 0;
            }
            
            testimonialSlider.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }
        
        // Défilement automatique toutes les 5 secondes
        setInterval(autoScroll, 5000);
    }
});