// About Section Enhanced Animations Script
class AboutAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        this.createIntersectionObserver();
        this.setupProgressBars();
        this.setupScrollAnimations();
    }

    createIntersectionObserver() {
        // Create intersection observer for scroll-triggered animations
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimations(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.about-animation-container, .profile-image-wrapper, .skill-item, .about-text-fade');
        animatedElements.forEach(el => this.observer.observe(el));
    }

    triggerAnimations(target) {
        if (target.classList.contains('profile-image-wrapper')) {
            target.style.animationPlayState = 'running';
        }
        
        if (target.classList.contains('skill-item')) {
            this.animateProgressBars(target);
        }

        if (target.classList.contains('about-text-fade')) {
            target.style.animationPlayState = 'running';
        }
    }

    setupProgressBars() {
        // Initialize progress bars with data attributes
        const progressBars = document.querySelectorAll('.progress-bar .progress-bar-fill');
        progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width') || bar.style.width;
            if (width) {
                bar.setAttribute('data-width', width);
                bar.style.width = '0%';
                bar.style.setProperty('--progress-width', width);
            }
        });
    }

    setupScrollAnimations() {
        // Initialize scroll-triggered animations
        const scrollElements = document.querySelectorAll('.animate-on-scroll');
        scrollElements.forEach(el => {
            el.classList.add('animated');
        });
    }

    // Utility method to restart animations
    restartAnimations() {
        const animatedElements = document.querySelectorAll('[style*="animation"]');
        animatedElements.forEach(el => {
            el.style.animation = 'none';
            el.offsetHeight; // Trigger reflow
            el.style.animation = null;
        });
    }

    // Method to pause/resume all animations
    toggleAnimations(pause = true) {
        const container = document.querySelector('.about-animation-container');
        if (container) {
            container.style.animationPlayState = pause ? 'paused' : 'running';
        }
    }

    // Method to check if animations are supported
    static isSupported() {
        return 'IntersectionObserver' in window && window.innerWidth > 768;
    }
}

// Enhanced progress bar initialization
class ProgressBarAnimator {
    constructor() {
        this.bars = [];
        this.init();
    }

    init() {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => this.setupBar(bar));
    }

    setupBar(bar) {
        const fill = bar.querySelector('.progress-bar-fill');
        if (fill) {
            const width = fill.style.width || fill.getAttribute('data-width');
            if (width) {
                fill.setAttribute('data-width', width);
                fill.style.width = '0%';
                this.bars.push({ element: fill, targetWidth: width });
            }
        }
    }

    animateAll() {
        this.bars.forEach((bar, index) => {
            setTimeout(() => {
                bar.element.style.width = bar.targetWidth;
            }, index * 200);
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (AboutAnimations.isSupported()) {
        new AboutAnimations();
        new ProgressBarAnimator();
        
        // Add animation container class to about section
        const aboutSection = document.querySelector('#about-section');
        if (aboutSection) {
            aboutSection.classList.add('about-animation-container');
        }
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    if (AboutAnimations.isSupported()) {
        // Re-initialize if needed
        setTimeout(() => {
            new AboutAnimations();
        }, 100);
    }
});

// Export for global access
window.AboutAnimations = AboutAnimations;
window.ProgressBarAnimator = ProgressBarAnimator;
