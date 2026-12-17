/* =========================================================
   MD SAGOR HOSSAIN — CONTACT SECTION
   FORM VALIDATION & MAILTO INTEGRATION
   VERSION 3.0
========================================================= */

(() => {
  'use strict';

  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (
    !form ||
    !feedback ||
    form.dataset.initialized === 'true'
  ) {
    return;
  }

  const nameInput = document.getElementById('c-name');
  const emailInput = document.getElementById('c-email');
  const subjectInput = document.getElementById('c-subject');
  const messageInput = document.getElementById('c-message');

  const submitButton = form.querySelector('button[type="submit"]');

  if (!nameInput || !emailInput || !subjectInput || !messageInput) {
    return;
  }

  form.dataset.initialized = 'true';

  const fields = [
    nameInput,
    emailInput,
    subjectInput,
    messageInput
  ];

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const EMAIL_TO = 'sagorking909@gmail.com';

  /* -----------------------------------------
     CLEAR FIELD ERRORS
  ----------------------------------------- */

  function clearFieldStates() {
    fields.forEach((field) => {
      field.removeAttribute('aria-invalid');
    });
  }

  /* -----------------------------------------
     CLEAR FEEDBACK
  ----------------------------------------- */

  function clearFeedback() {
    feedback.textContent = '';
    feedback.classList.remove('is-error', 'is-valid');
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
  }

  /* -----------------------------------------
     SHOW FEEDBACK
  ----------------------------------------- */

  function showFeedback(message, type = 'success', invalidField = null) {
    clearFieldStates();

    feedback.textContent = message;

    feedback.classList.toggle('is-error', type === 'error');
    feedback.classList.toggle('is-valid', type === 'success');

    feedback.setAttribute(
      'role',
      type === 'error' ? 'alert' : 'status'
    );

    feedback.setAttribute(
      'aria-live',
      type === 'error' ? 'assertive' : 'polite'
    );

    if (invalidField) {
      invalidField.setAttribute('aria-invalid', 'true');
      invalidField.focus();
    }
  }

  /* -----------------------------------------
     VALIDATE EMAIL
  ----------------------------------------- */

  function isValidEmail(email) {
    return EMAIL_REGEX.test(email);
  }

  /* -----------------------------------------
     BUILD EMAIL URL
  ----------------------------------------- */

  function buildMailtoUrl(values) {
    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${values.subject}`
    );

    const body = encodeURIComponent(
      `Name: ${values.name}\n` +
      `Email: ${values.email}\n\n` +
      `Project Details:\n${values.message}`
    );

    return `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;
  }

  /* -----------------------------------------
     INPUT EVENT
  ----------------------------------------- */

  form.addEventListener('input', (event) => {
    const target = event.target;

    if (fields.includes(target)) {
      target.removeAttribute('aria-invalid');
    }

    clearFeedback();
  });

  /* -----------------------------------------
     SUBMIT EVENT
  ----------------------------------------- */

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const values = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      subject: subjectInput.value.trim(),
      message: messageInput.value.trim()
    };

    const requiredFields = [
      { value: values.name, element: nameInput },
      { value: values.email, element: emailInput },
      { value: values.subject, element: subjectInput },
      { value: values.message, element: messageInput }
    ];

    /* Required field validation */
    for (const field of requiredFields) {
      if (!field.value) {
        showFeedback(
          'Please fill in all fields before continuing.',
          'error',
          field.element
        );
        return;
      }
    }

    /* Email validation */
    if (!isValidEmail(values.email)) {
      showFeedback(
        'Please enter a valid email address.',
        'error',
        emailInput
      );
      return;
    }

    /* Message length validation */
    if (values.message.length < 10) {
      showFeedback(
        'Your message must contain at least 10 characters.',
        'error',
        messageInput
      );
      return;
    }

    /* Prepare email */
    const mailtoUrl = buildMailtoUrl(values);

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.querySelector('span').textContent = 'Opening Email App...';
    }

    showFeedback(
      'Your details are ready. Your email app will open so you can review and send your message.',
      'success'
    );

    /* Open the user's email application */
    window.location.href = mailtoUrl;

    /* Restore button */
    window.setTimeout(() => {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.querySelector('span').textContent = 'Send Message';
      }
    }, 1800);
  });

})();
