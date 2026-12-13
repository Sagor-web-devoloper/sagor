/* =========================================
   CONTACT SECTION
   FORM VALIDATION & FEEDBACK (OPTIMIZED)
========================================= */

(() => {
    'use strict';

    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    if (!form || !feedback || form.dataset.initialized === 'true') {
        return;
    }

    const nameInput = document.getElementById('c-name');
    const emailInput = document.getElementById('c-email');
    const subjectInput = document.getElementById('c-subject');
    const messageInput = document.getElementById('c-message');

    if (!nameInput || !emailInput || !subjectInput || !messageInput) {
        return;
    }

    form.dataset.initialized = 'true';

    const fields = [nameInput, emailInput, subjectInput, messageInput];

    function clearFieldStates() {
        fields.forEach((field) => {
            field.removeAttribute('aria-invalid');
        });
    }

    function showFeedback(message, type = 'success', invalidField = null) {
        clearFieldStates();

        feedback.textContent = message;
        feedback.classList.toggle('is-error', type === 'error');
        feedback.classList.toggle('is-valid', type === 'success');
        feedback.style.color = type === 'error' ? '#ff6b6b' : '#35D69A';
        feedback.setAttribute('role', type === 'error' ? 'alert' : 'status');
        feedback.setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite');

        if (invalidField) {
            invalidField.setAttribute('aria-invalid', 'true');
            invalidField.focus();
        }
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    form.addEventListener('input', (event) => {
        if (event.target instanceof HTMLElement) {
            event.target.removeAttribute('aria-invalid');
        }

        if (feedback.textContent) {
            feedback.textContent = '';
            feedback.classList.remove('is-error', 'is-valid');
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        const firstEmpty = [
            { value: name, el: nameInput },
            { value: email, el: emailInput },
            { value: subject, el: subjectInput },
            { value: message, el: messageInput }
        ].find((item) => !item.value);

        if (firstEmpty) {
            showFeedback(
                'Please fill in all fields before sending.',
                'error',
                firstEmpty.el
            );
            return;
        }

        if (!isValidEmail(email)) {
            showFeedback(
                'Please enter a valid email address.',
                'error',
                emailInput
            );
            return;
        }

        if (message.length < 10) {
            showFeedback(
                'Your message must contain at least 10 characters.',
                'error',
                messageInput
            );
            return;
        }

        showFeedback(
            'Validation successful! Live email sending is not connected yet.',
            'success'
        );
    });
})();