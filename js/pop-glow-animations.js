// Pop Glow Animations for Soft Skills Headings
(function() {
  'use strict';

  // Wait for DOM to load
  document.addEventListener('DOMContentLoaded', function() {
    
    // Get all soft skills headings
    const softSkillsHeadings = document.querySelectorAll('#resume-section .resume-wrap h2');
    
    // Intersection Observer for scroll-triggered animations
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add animation class
          entry.target.classList.add('soft-skills-heading');
          
          // Add glow effect on hover
          entry.target.addEventListener('mouseenter', function() {
            this.style.animation = 'glowPulse 1.5s ease-in-out infinite';
          });
          
          entry.target.addEventListener('mouseleave', function() {
            this.style.animation = 'popGlow 2s ease-in-out infinite';
          });
          
          // Remove from observer once animated
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Observe all soft skills headings
    softSkillsHeadings.forEach(heading => {
      observer.observe(heading);
    });
    
    // Add staggered animation delay
    softSkillsHeadings.forEach((heading, index) => {
      heading.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Add click effect
    softSkillsHeadings.forEach(heading => {
      heading.addEventListener('click', function() {
        this.style.animation = 'none';
        this.offsetHeight; // Trigger reflow
        this.style.animation = 'popGlow 0.5s ease-in-out';
      });
    });
    
    // Add CSS classes dynamically
    const style = document.createElement('style');
    style.textContent = `
      .soft-skills-heading {
        animation: popGlow 2s ease-in-out infinite;
        cursor: pointer;
      }
      
      .soft-skills-heading:hover {
        animation: glowPulse 1.5s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);
    
    // Add CSS animation support detection
    const supportsAnimations = () => {
      const style = document.createElement('style');
      style.textContent = '@keyframes test { from { opacity: 0; } to { opacity: 1; } }';
      document.head.appendChild(style);
      const result = style.sheet.cssRules.length > 0;
      document.head.removeChild(style);
      return result;
    };
    
    if (!supportsAnimations()) {
      // Fallback for browsers without animation support
      softSkillsHeadings.forEach(heading => {
        heading.style.color = '#ffbd39';
        heading.style.textShadow = '0 0 10px rgba(255, 189, 57, 0.5)';
      });
    }
  });
})();
