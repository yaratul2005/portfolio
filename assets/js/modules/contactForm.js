/**
 * Contact Form Module
 * Holographic form with validation and animations
 */

export class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitButton = document.getElementById('submitButton');
        this.formMessage = document.getElementById('formMessage');
        this.fields = this.form?.querySelectorAll('.form-field input, .form-field textarea');
        
        this.init();
    }

    /**
     * Initialize contact form
     */
    init() {
        if (!this.form) return;
        
        this.setupFieldAnimations();
        this.setupValidation();
        this.setupSubmit();
    }

    /**
     * Setup floating label animations
     */
    setupFieldAnimations() {
        this.fields?.forEach(field => {
            // Check if field has value on load
            if (field.value) {
                field.classList.add('has-value');
            }
            
            field.addEventListener('focus', () => {
                field.classList.add('focused');
                this.animateFieldFocus(field);
            });
            
            field.addEventListener('blur', () => {
                field.classList.remove('focused');
                if (!field.value) {
                    field.classList.remove('has-value');
                }
            });
            
            field.addEventListener('input', () => {
                if (field.value) {
                    field.classList.add('has-value');
                } else {
                    field.classList.remove('has-value');
                }
            });
        });
    }

    /**
     * Animate field on focus
     */
    animateFieldFocus(field) {
        if (typeof anime !== 'undefined') {
            anime({
                targets: field,
                scale: [1, 1.02],
                duration: 300,
                easing: 'easeOutQuad'
            });
        }
    }

    /**
     * Setup form validation
     */
    setupValidation() {
        this.fields?.forEach(field => {
            field.addEventListener('blur', () => {
                this.validateField(field);
            });
            
            field.addEventListener('input', () => {
                // Clear error on input
                if (field.classList.contains('error')) {
                    this.clearFieldError(field);
                }
            });
        });
    }

    /**
     * Validate a single field
     */
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Required check
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        
        // Update field state
        if (isValid) {
            this.setFieldValid(field);
        } else {
            this.setFieldError(field, errorMessage);
        }
        
        return isValid;
    }

    /**
     * Set field as valid
     */
    setFieldValid(field) {
        field.classList.remove('error');
        field.classList.add('valid');
        
        // Animate green glow
        if (typeof anime !== 'undefined') {
            anime({
                targets: field,
                borderColor: ['rgba(255, 255, 255, 0.1)', 'hsl(120, 100%, 50%)'],
                duration: 300,
                easing: 'easeOutQuad'
            });
        }
    }

    /**
     * Set field as error
     */
    setFieldError(field, message) {
        field.classList.remove('valid');
        field.classList.add('error');
        
        // Shake animation
        if (typeof anime !== 'undefined') {
            anime({
                targets: field,
                translateX: [-10, 10, -10, 10, 0],
                duration: 400,
                easing: 'easeInOutQuad'
            });
        } else {
            field.style.animation = 'shake 0.4s ease-in-out';
        }
        
        // Show error message
        this.showFieldError(field, message);
    }

    /**
     * Show field error message
     */
    showFieldError(field, message) {
        let errorElement = field.parentElement.querySelector('.field-error');
        
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            field.parentElement.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        // Fade in
        if (typeof anime !== 'undefined') {
            anime({
                targets: errorElement,
                opacity: [0, 1],
                translateY: [-10, 0],
                duration: 300
            });
        }
    }

    /**
     * Clear field error
     */
    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentElement.querySelector('.field-error');
        if (errorElement) {
            if (typeof anime !== 'undefined') {
                anime({
                    targets: errorElement,
                    opacity: [1, 0],
                    translateY: [0, -10],
                    duration: 200,
                    complete: () => {
                        errorElement.remove();
                    }
                });
            } else {
                errorElement.remove();
            }
        }
    }

    /**
     * Setup form submission
     */
    setupSubmit() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Validate all fields
            let isValid = true;
            this.fields?.forEach(field => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });
            
            if (!isValid) {
                this.showMessage('Please fix the errors above', 'error');
                return;
            }
            
            // Submit form
            await this.submitForm();
        });
    }

    /**
     * Submit form to server
     */
    async submitForm() {
        if (!this.submitButton) return;
        
        // Show loading state
        this.submitButton.classList.add('loading');
        this.submitButton.disabled = true;
        
        // Get form data
        const formData = new FormData(this.form);
        
        try {
            const response = await fetch('/api/contact.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                this.showMessage('Message sent successfully!', 'success');
                this.form.reset();
                this.fields?.forEach(field => {
                    field.classList.remove('has-value', 'valid', 'error');
                });
                
                // Confetti effect
                this.createConfetti();
            } else {
                this.showMessage(result.message || 'Error sending message', 'error');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            this.showMessage('Error sending message. Please try again.', 'error');
        } finally {
            this.submitButton.classList.remove('loading');
            this.submitButton.disabled = false;
        }
    }

    /**
     * Show form message
     */
    showMessage(message, type) {
        if (!this.formMessage) return;
        
        this.formMessage.textContent = message;
        this.formMessage.className = `form-message ${type}`;
        this.formMessage.style.display = 'block';
        
        // Animate in
        if (typeof anime !== 'undefined') {
            anime({
                targets: this.formMessage,
                opacity: [0, 1],
                translateY: [-20, 0],
                duration: 400,
                easing: 'easeOutQuad'
            });
        }
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            if (typeof anime !== 'undefined') {
                anime({
                    targets: this.formMessage,
                    opacity: [1, 0],
                    translateY: [0, -20],
                    duration: 300,
                    complete: () => {
                        this.formMessage.style.display = 'none';
                    }
                });
            } else {
                this.formMessage.style.display = 'none';
            }
        }, 5000);
    }

    /**
     * Create confetti effect on success
     */
    createConfetti() {
        const confettiCount = 100;
        const colors = [
            'hsl(280, 100%, 65%)',
            'hsl(190, 100%, 50%)',
            'hsl(120, 100%, 50%)',
            'hsl(60, 100%, 50%)'
        ];
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-particle';
            confetti.style.cssText = `
                position: fixed;
                width: ${5 + Math.random() * 10}px;
                height: ${5 + Math.random() * 10}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                pointer-events: none;
                z-index: 10000;
            `;
            
            document.body.appendChild(confetti);
            
            // Animate confetti
            if (typeof anime !== 'undefined') {
                anime({
                    targets: confetti,
                    translateY: window.innerHeight + 100,
                    translateX: (Math.random() - 0.5) * 200,
                    rotate: Math.random() * 720,
                    opacity: [1, 0],
                    duration: 2000 + Math.random() * 1000,
                    easing: 'easeOutQuad',
                    complete: () => {
                        confetti.remove();
                    }
                });
            } else {
                // Fallback CSS animation
                confetti.style.animation = `confettiFall ${2 + Math.random()}s linear forwards`;
                setTimeout(() => confetti.remove(), 3000);
            }
        }
    }
}



