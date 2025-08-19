// Soft Skills Pop-up Animation Script
class SoftSkillsAnimation {
    constructor() {
        this.skills = document.querySelectorAll('.resume-wrap');
        this.init();
    }

    init() {
        this.addPopUpEffects();
        this.addHoverEffects();
        this.addScrollAnimations();
    }

    addPopUpEffects() {
        this.skills.forEach((skill, index) => {
            // Add skill-item class for animations
            skill.classList.add('skill-item');
            
            // Add data attributes for enhanced effects
            skill.setAttribute('data-skill', `skill-${index + 1}`);
            
            // Create pop-up content
            const skillName = skill.querySelector('h2').textContent;
            const skillDesc = skill.querySelector('p').textContent;
            
            // Add enhanced hover effect
            skill.addEventListener('mouseenter', () => {
                this.showPopUp(skill, skillName, skillDesc);
            });
            
            skill.addEventListener('mouseleave', () => {
                this.hidePopUp(skill);
            });
        });
    }

    addHoverEffects() {
        this.skills.forEach(skill => {
            skill.addEventListener('mouseenter', () => {
                skill.style.transform = 'translateY(-10px) scale(1.02)';
                skill.style.boxShadow = '0 15px 35px rgba(255, 189, 57, 0.2)';
            });
            
            skill.addEventListener('mouseleave', () => {
                skill.style.transform = 'translateY(0) scale(1)';
                skill.style.boxShadow = 'none';
            });
        });
    }

    addScrollAnimations() {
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

        this.skills.forEach(skill => {
            observer.observe(skill);
        });
    }

    showPopUp(skill, name, desc) {
        // Create pop-up element if it doesn't exist
        if (!skill.querySelector('.skill-popup')) {
            const popup = document.createElement('div');
            popup.className = 'skill-popup';
            popup.innerHTML = `
                <div class="popup-content">
                    <h4>${name}</h4>
                    <p>${desc}</p>
                    <div class="skill-level">
                        <div class="skill-bar">
                            <div class="skill-progress"></div>
                        </div>
                    </div>
                </div>
            `;
            skill.appendChild(popup);
            
            // Animate pop-up
            setTimeout(() => {
                popup.style.opacity = '1';
                popup.style.transform = 'translateY(0)';
            }, 10);
        }
    }

    hidePopUp(skill) {
        const popup = skill.querySelector('.skill-popup');
        if (popup) {
            popup.style.opacity = '0';
            popup.style.transform = 'translateY(10px)';
            setTimeout(() => {
                popup.remove();
            }, 300);
        }
    }
}

// Enhanced click effects
class SkillClickEffects {
    constructor() {
        this.skills = document.querySelectorAll('.resume-wrap');
        this.init();
    }

    init() {
        this.skills.forEach(skill => {
            skill.addEventListener('click', () => {
                this.createRippleEffect(skill);
                this.showDetailedInfo(skill);
            });
        });
    }

    createRippleEffect(element) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 189, 57, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    showDetailedInfo(skill) {
        const skillName = skill.querySelector('h2').textContent;
        const modal = document.createElement('div');
        modal.className = 'skill-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close">&times;</span>
                <h2>${skillName}</h2>
                <p>Detailed information about ${skillName}...</p>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        modal.querySelector('.close').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SoftSkillsAnimation();
    new SkillClickEffects();
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .skill-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(231, 22, 22, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.3s ease;
    }
    
    .modal-content {
        background: white;
        padding: 30px;
        border-radius: 10px;
        max-width: 500px;
        width: 90%;
        position: relative;
        animation: slideIn 0.3s ease;
    }
    
    .close {
        position: absolute;
        top: 10px;
        right: 15px;
        font-size: 24px;
        cursor: pointer;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideIn {
        from { transform: translateY(-50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
`;
