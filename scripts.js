document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Smooth Scrolling para los enlaces del menú ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 2. Validación y Simulación del Formulario ---
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Efecto visual en el botón
            const btn = this.querySelector('button');
            const originalText = btn.innerText;
            
            // Cambiar estado del botón
            btn.innerText = "¡ENVIADO!";
            btn.style.backgroundColor = "var(--accent-magenta)";
            btn.style.color = "white";
            btn.style.borderColor = "var(--accent-magenta)";
            
            // Resetear después de 3 segundos
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = "transparent";
                btn.style.color = "var(--accent-cyan)";
                btn.style.borderColor = "var(--accent-cyan)";
                this.reset(); // Limpia los campos
            }, 3000);
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Detectar si estamos en la página de contacto buscando el formulario
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = "¡ENVIADO!";
            btn.style.backgroundColor = "var(--accent-magenta)";
            btn.style.color = "white";
            btn.style.borderColor = "var(--accent-magenta)";
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = "transparent";
                btn.style.color = "var(--accent-cyan)";
                btn.style.borderColor = "var(--accent-cyan)";
                this.reset();
            }, 3000);
        });
    }
});