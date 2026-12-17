/**
 * StyleVault — Contact Form Validation
 * Validates required fields and email format, displaying accessible feedback messages.
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const statusBanner = document.getElementById('form-status');

  if (!form) {
    return;
  }

  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email-address');
  const topicSelect = document.getElementById('inquiry-topic');
  const messageInput = document.getElementById('message-text');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /**
   * Sets or clears an inline validation message for a specific form field.
   * @param {HTMLElement} input
   * @param {string} errorId
   * @param {string} errorMessage
   */
  const setFieldError = (input, errorId, errorMessage) => {
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) {
      return;
    }

    if (errorMessage) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = errorMessage;
    } else {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  };

  const validateForm = () => {
    let firstInvalidField = null;
    let isValid = true;

    const nameValue = nameInput.value.trim();
    if (nameValue.length < 2) {
      setFieldError(
        nameInput,
        'full-name-error',
        'Please enter your full name (at least 2 characters).'
      );
      firstInvalidField = firstInvalidField || nameInput;
      isValid = false;
    } else {
      setFieldError(nameInput, 'full-name-error', '');
    }

    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      setFieldError(
        emailInput,
        'email-address-error',
        'Please enter your email address.'
      );
      firstInvalidField = firstInvalidField || emailInput;
      isValid = false;
    } else if (!emailPattern.test(emailValue)) {
      setFieldError(
        emailInput,
        'email-address-error',
        'Please enter a valid email address (for example, name@example.com).'
      );
      firstInvalidField = firstInvalidField || emailInput;
      isValid = false;
    } else {
      setFieldError(emailInput, 'email-address-error', '');
    }

    const topicValue = topicSelect.value.trim();
    if (!topicValue) {
      setFieldError(
        topicSelect,
        'inquiry-topic-error',
        'Please select a style topic or inquiry category.'
      );
      firstInvalidField = firstInvalidField || topicSelect;
      isValid = false;
    } else {
      setFieldError(topicSelect, 'inquiry-topic-error', '');
    }

    const messageValue = messageInput.value.trim();
    if (messageValue.length < 10) {
      setFieldError(
        messageInput,
        'message-text-error',
        'Please write a message of at least 10 characters.'
      );
      firstInvalidField = firstInvalidField || messageInput;
      isValid = false;
    } else {
      setFieldError(messageInput, 'message-text-error', '');
    }

    return { isValid, firstInvalidField, nameValue, topicValue };
  };

  // Clear individual errors as user types/changes input
  [
    [nameInput, 'full-name-error'],
    [emailInput, 'email-address-error'],
    [topicSelect, 'inquiry-topic-error'],
    [messageInput, 'message-text-error']
  ].forEach(([field, errorId]) => {
    if (!field) {
      return;
    }
    const eventName = field.tagName === 'SELECT' ? 'change' : 'input';
    field.addEventListener(eventName, () => {
      if (field.classList.contains('is-invalid')) {
        setFieldError(field, errorId, '');
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const result = validateForm();

    if (!result.isValid) {
      statusBanner.hidden = false;
      statusBanner.className = 'form-status form-status--error';
      statusBanner.textContent =
        'Please correct the highlighted fields below before submitting your inquiry.';
      if (result.firstInvalidField) {
        result.firstInvalidField.focus();
      }
      return;
    }

    statusBanner.hidden = false;
    statusBanner.className = 'form-status form-status--success';
    statusBanner.textContent = `Thank you, ${result.nameValue}. Your inquiry about "${result.topicValue}" passed validation and has been submitted successfully.`;

    form.reset();
  });
});
