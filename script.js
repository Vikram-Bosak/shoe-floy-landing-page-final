// Antigravity Shoe Landing Page JavaScript

class AntigravityEffect {
    constructor() {
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        this.setupMouseTracking();
        this.createInteractiveParticles();
        this.setupFloatingShoes();
        this.setupScrollEffects();
        this.animate();
    }

    setupMouseTracking() {
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        // Also track touch for mobile
        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                this.mouseX = e.touches[0].clientX;
                this.mouseY = e.touches[0].clientY;
            }
        }, { passive: true });
    }

    createInteractiveParticles() {
        const particleBackground = document.querySelector('.particle-background');
        if (!particleBackground) return;

        // Create additional interactive particles
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle interactive';
            
            const size = Math.random() * 50 + 20;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            
            // Random animation properties
            particle.style.animationDuration = `${Math.random() * 15 + 10}s`;
            particle.style.animationDelay = `${Math.random() * 5}s`;
            particle.style.opacity = Math.random() * 0.2;
            
            particleBackground.appendChild(particle);
            this.particles.push({
                element: particle,
                size: size,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                originalLeft: parseFloat(particle.style.left),
                originalTop: parseFloat(particle.style.top)
            });
        }
    }

    setupFloatingShoes() {
        const shoes = document.querySelectorAll('.shoe.floating');
        shoes.forEach((shoe, index) => {
            shoe.addEventListener('mouseenter', () => {
                shoe.style.transform = 'translateY(-15px) rotate(5deg) scale(1.1)';
                shoe.style.transition = 'transform 0.4s ease';
            });
            
            shoe.addEventListener('mouseleave', () => {
                shoe.style.transform = 'translateY(0px) rotate(0deg) scale(1)';
                shoe.style.transition = 'transform 0.4s ease';
            });
            
            // Add click effect
            shoe.addEventListener('click', () => {
                shoe.style.transform = 'translateY(-10px) rotate(0deg) scale(1.05)';
                setTimeout(() => {
                    shoe.style.transform = 'translateY(0px) rotate(0deg) scale(1)';
                }, 300);
            });
        });
    }

    setupScrollEffects() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe sections
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });

        // Add initial animation class
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
                document.body.classList.add('page-loaded');
            }, 300);
        });
    }

    animate() {
        // Update interactive particles based on mouse position
        this.particles.forEach(particle => {
            const dx = (this.mouseX - window.innerWidth / 2) * 0.005;
            const dy = (this.mouseY - window.innerHeight / 2) * 0.005;
            
            const newLeft = particle.originalLeft + dx * 10;
            const newTop = particle.originalTop + dy * 10;
            
            particle.element.style.left = `${newLeft}%`;
            particle.element.style.top = `${newTop}%`;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize the antigravity effect when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AntigravityEffect();
    
    // Add CSS animation class for sections
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
            transition: opacity 0.8s ease, transform 0.8s ease !important;
        }
        
        section {
            opacity: 0;
            transform: translateY(50px);
        }
        
        .page-loaded .hero-content h2,
        .page-loaded .hero-content p,
        .page-loaded .shoe-showcase {
            animation: fadeInUp 0.8s ease forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});

// Add some interactive shoe data for enhancement
document.addEventListener('DOMContentLoaded', () => {
    const shoes = [
        { name: 'CloudWalker Elite', price: 129.99, tech: 'FloatFoam™ Midsole' },
        { name: 'AeroGlide Pro', price: 149.99, tech: 'Breathable Mesh Upper' },
        { name: 'ZenStep Comfort', price: 119.99, tech: 'Anti-Slip GravityGrip™' }
    ]; 

    // Add dynamic product information if needed
    const productTitles = document.querySelectorAll('.product-card h3');
    productTitles.forEach((title, index) => {
        if (shoes[index]) {
            title.textContent = shoes[index].name;
            
            // Add tech info as subtitle
            const techSpan = document.createElement('span');
            techSpan.className = 'product-tech';
            techSpan.textContent = shoes[index].tech;
            techSpan.style.display = 'block';
            techSpan.style.fontSize = '0.9rem';
            techSpan.style.color = '#7f8c8d';
            techSpan.style.marginTop = '0.5rem';
            title.parentNode.insertBefore(techSpan, title.nextSibling);
        }
    });
});

// Add keyboard accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any potential modals or overlays
        const modals = document.querySelectorAll('.modal:not([hidden])');
        modals.forEach(modal => {
            modal.setAttribute('hidden', '');
        });
    }
});

// Performance optimization: reduce animations on low-end devices
if (navigator.deviceMemory && navigator.deviceMemory < 4) {
    document.body.classList.add('reduced-motion');
    const style = document.createElement('style');
    style.textContent = `
        * {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
        }
        .particle {
            animation: none !important;
        }
    `;
    document.head.appendChild(style);
}

// Export for potential use in other modules
window.AntigravityEffect = AntigravityEffect;
