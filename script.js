const menuBtn = document.querySelector('#menu-btn');
const navLinks = document.querySelector('#nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

const form = document.getElementById('contactForm');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const messageInput = document.getElementById('message');

const submitBtn = document.getElementById('submitBtn');

const thankYouMessage = document.getElementById('thankYouMessage');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm() {

  let valid = true;

  // Name

  if (nameInput.value.trim() === '') {
    showError(nameInput, 'Name is required');
    valid = false;
  } else {
    clearError(nameInput);
  }

  // Email

  if (!emailRegex.test(emailInput.value)) {
    showError(emailInput, 'Enter a valid email');
    valid = false;
  } else {
    clearError(emailInput);
  }

  // Phone

  if (
    phoneInput.value.trim() !== '' &&
    !/^\d{10,13}$/.test(phoneInput.value)
  ) {
    showError(phoneInput, 'Phone must be 10-13 digits');
    valid = false;
  } else {
    clearError(phoneInput);
  }

  // Message

  if (messageInput.value.trim() === '') {
    showError(messageInput, 'Message is required');
    valid = false;
  } else {
    clearError(messageInput);
  }

  submitBtn.disabled = !valid;

  return valid;
}

function showError(input, message) {

  input.style.border = '2px solid red';

  input.nextElementSibling.textContent = message;
}

function clearError(input) {

  input.style.border = '1px solid #ccc';

  input.nextElementSibling.textContent = '';
}

[nameInput, emailInput, phoneInput, messageInput].forEach(input => {

  input.addEventListener('blur', validateForm);

  input.addEventListener('input', validateForm);

});

form.addEventListener('submit', (e) => {

  e.preventDefault();

  if (validateForm()) {

    form.style.display = 'none';

    thankYouMessage.classList.remove('hidden');

    thankYouMessage.classList.add('fade-in');
  }

});