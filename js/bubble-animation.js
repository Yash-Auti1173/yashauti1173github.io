// Bubble Animation Script
class BubbleAnimation {
    constructor() {
        this.container = null;
        this.bubbles = [];
        this.init();
    }

    init() {
        this.createContainer();
        this.generateBubbles();
        this.startAnimation();
    }

    createContainer() {
        this.container = document.createElement('div');
        this.container.className = 'bubble-container';
        document.body.insertBefore(this.container, document.body.firstChild);
    }

    generateBubbles() {
        const bubbleCount = 15;
        
        for (let i = 0; i < bubbleCount; i++) {
            const bubble = this.createBubble();
            this.container.appendChild(bubble);
            this.bubbles.push(bubble);
        }
    }

    createBubble() {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        // Random properties
        const size = Math.random() * 60 + 20; // 10-70px
        const duration = Math.random() * 8 + 4; // 4-12s
        const delay = Math.random() * 5; // 0-5s
        const left = Math.random() * 100; // 0-100%
        
        bubble.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;
        
        return bubble;
    }

    startAnimation() {
        // Reset animation periodically
        setInterval(() => {
            this.bubbles.forEach(bubble => {
                if (bubble.getBoundingClientRect().top < -100) {
                    this.resetBubble(bubble);
                }
            });
        }, 1000);
    }

    resetBubble(bubble) {
        const size = Math.random() * 60 + 20;
        const duration = Math.random() * 8 + 4;
        const delay = Math.random() * 2;
        const left = Math.random() * 100;
        
        bubble.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;
    }

    // Method to pause/resume animation
    pause() {
        this.container.style.animationPlayState = 'paused';
    }

    resume() {
        this.container.style.animationPlayState = 'running';
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (window.innerWidth > 768) {
        new BubbleAnimation();
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    const container = document.querySelector('.bubble-container');
    if (window.innerWidth <= 768 && container) {
        container.remove();
    } else if (window.innerWidth > 768 && !container) {
        new BubbleAnimation();
    }
});
