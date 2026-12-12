/* =========================================
   CONTACT SECTION
   FORM VALIDATION & FEEDBACK
========================================= */

(() => {
    'use strict';

    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    if (!form || !feedback) return;

    const nameInput = document.getElementById('c-name');
    const emailInput = document.getElementById('c-email');
    const subjectInput = document.getElementById('c-subject');
    const messageInput = document.getElementById('c-message');

    // Check all required fields exist
    if (!nameInput || !emailInput || !subjectInput || !messageInput) {
        return;
    }

    // Show feedback message
    function showFeedback(message, type = 'success') {
        feedback.textContent = message;

        feedback.style.color =
            type === 'error' ? '#ff6b6b' : '#35D69A';

        feedback.setAttribute('role', 'status');
        feedback.setAttribute('aria-live', 'polite');
    }

    // Basic email validation
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Clear feedback while typing
    form.addEventListener('input', () => {
        feedback.textContent = '';
    });

    // Form Submit
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        // Empty field validation
        if (!name || !email || !subject || !message) {
            showFeedback(
                'Please fill in all fields before sending.',
                'error'
            );
            return;
        }

        // Email validation
        if (!isValidEmail(email)) {
            showFeedback(
                'Please enter a valid email address.',
                'error'
            );
            emailInput.focus();
            return;
        }

        // Message length validation
        if (message.length < 10) {
            showFeedback(
                'Your message must contain at least 10 characters.',
                'error'
            );
            messageInput.focus();
            return;
        }

        // Frontend validation passed
        showFeedback(
            'Validation successful! Live email sending is not connected yet.',
            'success'
        );

        console.info('Contact form validation passed.');
    });

})();
