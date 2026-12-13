/* =========================================================
   CONTACT SECTION
   FORM VALIDATION & FEEDBACK (OPTIMIZED)
========================================================= */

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
    const submitButton = form.querySelector('button[type="submit"]');
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function clearFieldStates() {
        for (let i = 0; i < fields.length; i += 1) {
            fields[i].removeAttribute('aria-invalid');
        }
    }

    function clearFeedback() {
        if (!feedback.textContent && !feedback.classList.contains('is-error') && !feedback.classList.contains('is-valid')) {
            return;
        }
        feedback.textContent = '';
        feedback.classList.remove('is-error', 'is-valid');
        feedback.style.color = '';
        feedback.setAttribute('role', 'status');
        feedback.setAttribute('aria-live', 'polite');
    }

    function showFeedback(message, type = 'success', invalidField = null) {
        clearFieldStates();

        feedback.textContent = message;
        feedback.classList.toggle('is-error', type === 'error');
        feedback.classList.toggle('is-valid', type === 'success');
        feedback.style.color = type === 'error' ? '#ff6b6b' : '#35D69A';
        feedback.setAttribute('role', type === 'error' ? 'alert' : 'status');
        feedback.setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite');

        if (invalidField && typeof invalidField.focus === 'function') {
            invalidField.setAttribute('aria-invalid', 'true');
            invalidField.focus({ preventScroll: false });
        }
    }

    function isValidEmail(email) {
        return EMAIL_REGEX.test(email);
    }

    function buildMailtoUrl({ name, email, subject, message }) {
        const cleanSubject = encodeURIComponent(`Portfolio Inquiry: ${subject}`);
        const cleanBody = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        return `mailto:sagorking909@gmail.com?subject=${cleanSubject}&body=${cleanBody}`;
    }

    form.addEventListener('input', (event) => {
        const target = event.target;
        if (target instanceof HTMLElement) {
            target.removeAttribute('aria-invalid');
        }
        clearFeedback();
    }, { passive: true });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const values = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            subject: subjectInput.value.trim(),
            message: messageInput.value.trim()
        };

        const entries = [
            { value: values.name, el: nameInput, label: 'name' },
            { value: values.email, el: emailInput, label: 'email' },
            { value: values.subject, el: subjectInput, label: 'subject' },
            { value: values.message, el: messageInput, label: 'message' }
        ];

        for (let i = 0; i < entries.length; i += 1) {
            if (!entries[i].value) {
                showFeedback(
                    'Please fill in all fields before sending.',
                    'error',
                    entries[i].el
                );
                return;
            }
        }

        if (!isValidEmail(values.email)) {
            showFeedback(
                'Please enter a valid email address.',
                'error',
                emailInput
            );
            return;
        }

        if (values.message.length < 10) {
            showFeedback(
                'Your message must contain at least 10 characters.',
                'error',
                messageInput
            );
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;
        }

        const mailtoLink = buildMailtoUrl(values);

        showFeedback(
            'Details look good! Opening your email client to send to sagorking909@gmail.com, or you can message directly via WhatsApp (+880 1704-907401).',
            'success'
        );

        window.location.href = mailtoLink;

        window.setTimeout(() => {
            if (submitButton) {
                submitButton.disabled = false;
            }
        }, 1200);
    });
})();