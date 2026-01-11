// Animations and Effects for Bigben Plumbing

document.addEventListener('DOMContentLoaded', function() {
    // Animate elements when they come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };
    
    // Add smooth scroll to anchor links
    const smoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };
    
    // Add parallax effect to elements with data-parallax attribute
    const parallaxEffect = () => {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        if (!parallaxElements.length) return;
        
        window.addEventListener('scroll', () => {
            const scrollPosition = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.getAttribute('data-parallax-speed')) || 0.3;
                const offset = scrollPosition * speed;
                element.style.transform = `translateY(${offset}px)`;
            });
        });
    };
    
    // Add hover effect to service cards
    const serviceHoverEffect = () => {
        const serviceCards = document.querySelectorAll('.service-card');
        
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.classList.add('hover');
            });
            
            card.addEventListener('mouseleave', function() {
                this.classList.remove('hover');
            });
        });
    };
    
    // Initialize all animations and effects
    const initAnimations = () => {
        // Add animation classes to elements
        const animateElements = document.querySelectorAll('.fade-in, .slide-up, .slide-down, .slide-left, .slide-right');
        
        animateElements.forEach((element, index) => {
            // Add delay based on element index for staggered animations
            const delay = index * 0.1;
            element.style.animationDelay = `${delay}s`;
            
            // Add the 'animate' class to trigger the animation
            element.classList.add('animate');
        });
        
        // Initialize other effects
        smoothScroll();
        parallaxEffect();
        serviceHoverEffect();
        
        // Initial check for elements in viewport
        animateOnScroll();
    };
    
    // Run animations when the page loads
    initAnimations();
    
    // Check for elements in viewport on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Handle lazy loading of images
    if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading is supported
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support native lazy loading
        const lazyLoad = function() {
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            
            const imageObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('loading');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            lazyImages.forEach(function(img) {
                imageObserver.observe(img);
            });
        };
        
        document.addEventListener('DOMContentLoaded', lazyLoad);
    }
    
    // Add loading animation to buttons with loading state
    const buttons = document.querySelectorAll('.btn-loading');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.add('loading');
            this.innerHTML = '<span class="spinner"></span> ' + this.getAttribute('data-loading-text');
            
            // Simulate loading (replace with actual form submission or async operation)
            setTimeout(() => {
                this.classList.remove('loading');
                this.innerHTML = this.getAttribute('data-original-text');
            }, 2000);
        });
        
        // Store original button text
        button.setAttribute('data-original-text', button.textContent);
    });
    
    // Add click animation to elements with 'click-animation' class
    const clickableElements = document.querySelectorAll('.click-animation');
    
    clickableElements.forEach(element => {
        element.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            // Remove ripple after animation completes
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Utility function to check if an element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add CSS for animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    /* Animation keyframes */
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideUp {
        from { 
            opacity: 0;
            transform: translateY(30px);
        }
        to { 
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideDown {
        from { 
            opacity: 0;
            transform: translateY(-30px);
        }
        to { 
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideLeft {
        from { 
            opacity: 0;
            transform: translateX(30px);
        }
        to { 
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideRight {
        from { 
            opacity: 0;
            transform: translateX(-30px);
        }
        to { 
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    /* Animation classes */
    .fade-in {
        opacity: 0;
        animation: fadeIn 0.8s ease forwards;
    }
    
    .slide-up {
        opacity: 0;
        animation: slideUp 0.8s ease forwards;
    }
    
    .slide-down {
        opacity: 0;
        animation: slideDown 0.8s ease forwards;
    }
    
    .slide-left {
        opacity: 0;
        animation: slideLeft 0.8s ease forwards;
    }
    
    .slide-right {
        opacity: 0;
        animation: slideRight 0.8s ease forwards;
    }
    
    /* Ripple effect */
    .ripple {
        position: absolute;
        background: rgba(255, 255, 255, 0.7);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    /* Loading spinner */
    .spinner {
        display: inline-block;
        width: 20px;
        height: 20px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        border-top-color: #fff;
        animation: spin 1s ease-in-out infinite;
        margin-right: 8px;
        vertical-align: middle;
    }
    
    .btn.loading {
        pointer-events: none;
        opacity: 0.8;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    /* Service card hover effect */
    .service-card {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    
    .service-card.hover {
        transform: translateY(-10px);
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
    }
`;

document.head.appendChild(animationStyles);
