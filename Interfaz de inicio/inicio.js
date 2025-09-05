// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Trainer selection functionality
let selectedTrainer = null;

document.querySelectorAll('.trainer-card').forEach(card => {
    card.addEventListener('click', function() {
        // Remove previous selection
        document.querySelectorAll('.trainer-card').forEach(c => c.classList.remove('selected'));
        
        // Add selection to clicked card
        this.classList.add('selected');
        
        // Store selected trainer
        selectedTrainer = this.getAttribute('data-trainer');
        document.getElementById('trainer').value = selectedTrainer;
        
        // Add visual feedback
        this.style.transform = 'scale(1.05)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Form submission and validation
document.getElementById('reservation-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const trainer = document.getElementById('trainer').value;
    
    // Validation
    if (!date || !time || !trainer) {
        showNotification('Por favor, completa todos los campos', 'error');
        return;
    }
    
    // Date validation (no past dates)
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showNotification('No puedes reservar en fechas pasadas', 'error');
        return;
    }
    
    // Show loading state
    const submitButton = document.querySelector('.cta-button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Procesando...';
    submitButton.disabled = true;
    
    // Simulate processing time
    setTimeout(() => {
        // Format date for display
        const formattedDate = formatDate(date);
        const formattedTime = formatTime(time);
        
        // Update confirmation message
        document.getElementById('confirmation-date').textContent = formattedDate;
        document.getElementById('confirmation-time').textContent = formattedTime;
        document.getElementById('confirmation-trainer').textContent = trainer;
        
        // Show confirmation message
        const confirmationMessage = document.getElementById('confirmation-message');
        confirmationMessage.classList.add('show');
        
        // Hide form
        document.getElementById('reservation-form').style.display = 'none';
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Show success notification
        showNotification('¡Reserva confirmada exitosamente!', 'success');
        
        // Scroll to confirmation message
        confirmationMessage.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        
    }, 2000);
});

// Date formatting function
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('es-ES', options);
}

// Time formatting function
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${period}`;
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 10000;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        ${type === 'success' ? 'background: linear-gradient(45deg, #00b894, #00a085);' : ''}
        ${type === 'error' ? 'background: linear-gradient(45deg, #e74c3c, #c0392b);' : ''}
        ${type === 'info' ? 'background: linear-gradient(45deg, #3498db, #2980b9);' : ''}
    `;
    
    // Add notification to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        hideNotification(notification);
    });
}

// Hide notification function
function hideNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    switch(type) {
        case 'success': return '✓';
        case 'error': return '✕';
        case 'info': return 'ℹ';
        default: return 'ℹ';
    }
}

// Set minimum date to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Set default time to next available hour
    const timeInput = document.getElementById('time');
    const now = new Date();
    const nextHour = now.getHours() + 1;
    const formattedTime = `${nextHour.toString().padStart(2, '0')}:00`;
    timeInput.value = formattedTime;
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.benefit-card, .step, .section h2');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);

// Add CSS for animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .benefit-card, .step {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.6s ease;
    }
    
    .benefit-card.animate, .step.animate {
        opacity: 1;
        transform: translateY(0);
    }
    
    .section h2 {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.5s ease;
    }
    
    .section h2.animate {
        opacity: 1;
        transform: translateY(0);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-icon {
        font-size: 1.2rem;
        font-weight: bold;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
        opacity: 0.7;
        transition: opacity 0.3s ease;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
    
    /* Additional responsive improvements */
    @media (max-width: 768px) {
        .notification {
            right: 10px;
            left: 10px;
            max-width: none;
        }
    }
`;

document.head.appendChild(animationStyles);

// Form validation improvements
function validateForm() {
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const trainer = document.getElementById('trainer').value;
    
    let isValid = true;
    let errors = [];
    
    if (!date) {
        errors.push('Selecciona una fecha');
        isValid = false;
    }
    
    if (!time) {
        errors.push('Selecciona una hora');
        isValid = false;
    }
    
    if (!trainer) {
        errors.push('Elige un entrenador');
        isValid = false;
    }
    
    // Check if date is not in the past
    if (date) {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            errors.push('No puedes seleccionar fechas pasadas');
            isValid = false;
        }
        
        // Check if it's not more than 30 days in advance
        const maxDate = new Date();
        maxDate.setDate(maxDate.getDate() + 30);
        
        if (selectedDate > maxDate) {
            errors.push('No puedes reservar con más de 30 días de anticipación');
            isValid = false;
        }
    }
    
    // Check business hours (6 AM to 10 PM)
    if (time) {
        const [hours] = time.split(':');
        const hour = parseInt(hours);
        
        if (hour < 6 || hour > 22) {
            errors.push('El horario debe estar entre 6:00 AM y 10:00 PM');
            isValid = false;
        }
    }
    
    return { isValid, errors };
}

// Enhanced form submission
document.getElementById('reservation-form').removeEventListener('submit', arguments.callee);
document.getElementById('reservation-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const validation = validateForm();
    
    if (!validation.isValid) {
        validation.errors.forEach(error => {
            showNotification(error, 'error');
        });
        return;
    }
    
    // Get form values
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const trainer = document.getElementById('trainer').value;
    
    // Show loading state
    const submitButton = document.querySelector('.cta-button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.innerHTML = '<span>Procesando...</span>';
    submitButton.disabled = true;
    submitButton.style.opacity = '0.7';
    
    // Simulate API call
    setTimeout(() => {
        // Format date for display
        const formattedDate = formatDate(date);
        const formattedTime = formatTime(time);
        
        // Update confirmation message
        document.getElementById('confirmation-date').textContent = formattedDate;
        document.getElementById('confirmation-time').textContent = formattedTime;
        document.getElementById('confirmation-trainer').textContent = trainer;
        
        // Show confirmation message
        const confirmationMessage = document.getElementById('confirmation-message');
        confirmationMessage.classList.add('show');
        
        // Hide form with animation
        const form = document.getElementById('reservation-form');
        form.style.opacity = '0';
        form.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            form.style.display = 'none';
        }, 300);
        
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        submitButton.style.opacity = '1';
        
        // Show success notification
        showNotification('¡Reserva confirmada exitosamente!', 'success');
        
        // Scroll to confirmation message
        setTimeout(() => {
            confirmationMessage.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 500);
        
        // Optional: Add confetti effect or celebration animation
        createCelebrationEffect();
        
    }, 2000);
});

// Celebration effect function
function createCelebrationEffect() {
    // Create multiple celebration elements
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const celebration = document.createElement('div');
            celebration.innerHTML = '🎉';
            celebration.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                font-size: 2rem;
                pointer-events: none;
                z-index: 10000;
                animation: celebrate 2s ease-out forwards;
                transform: translate(-50%, -50%);
            `;
            
            // Random direction and distance
            const angle = (Math.PI * 2 * i) / 20;
            const distance = 100 + Math.random() * 100;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            celebration.style.setProperty('--x', x + 'px');
            celebration.style.setProperty('--y', y + 'px');
            
            document.body.appendChild(celebration);
            
            setTimeout(() => {
                if (celebration.parentNode) {
                    celebration.parentNode.removeChild(celebration);
                }
            }, 2000);
        }, i * 50);
    }
}

// Add celebration animation CSS
const celebrationStyles = document.createElement('style');
celebrationStyles.textContent = `
    @keyframes celebrate {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) scale(0);
            opacity: 0;
        }
    }
`;

document.head.appendChild(celebrationStyles);

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function() {
    // Trigger initial animation check
    animateOnScroll();
    
    // Add loading class to body and remove after page loads
    document.body.classList.add('loading');
    
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 500);
});

// Add page loading animation
const loadingStyles = document.createElement('style');
loadingStyles.textContent = `
    body.loading * {
        animation-delay: 0.1s;
    }
    
    /* Improved mobile menu for smaller screens */
    @media (max-width: 480px) {
        nav ul {
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .hero {
            padding: 0 1rem;
        }
    }
`;

document.head.appendChild(loadingStyles);