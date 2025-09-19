// Each section of your JavaScript should be commented to explain its purpose.

// --- Event Handling and Interactive Feature 1: Dynamic Content Toggle ---
// This section handles the event listener for the toggle button.
// It changes the visibility of the paragraph text and updates the button's text.
document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('toggle-button');
    const toggleText = document.getElementById('toggle-text');

    toggleButton.addEventListener('click', () => {
        // Toggles the 'hidden' class on the text element.
        // The CSS file defines what the 'hidden' class does (display: none;).
        toggleText.classList.toggle('hidden');

        // Changes the button's text based on the visibility.
        if (toggleText.classList.contains('hidden')) {
            toggleButton.textContent = 'Show Text';
        } else {
            toggleButton.textContent = 'Hide Text';
        }
    });

    // --- Interactive Feature 2: Password Visibility Toggle ---
    // This section listens for a click on the "Show/Hide" button for the password field.
    // It dynamically changes the input type to show or hide the password.
    const passwordField = document.getElementById('password-field');
    const togglePasswordButton = document.getElementById('toggle-password');

    togglePasswordButton.addEventListener('click', () => {
        // Toggles the type attribute of the input field.
        const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordField.setAttribute('type', type);

        // Changes the button text to reflect the current state.
        if (type === 'text') {
            togglePasswordButton.textContent = 'Hide';
        } else {
            togglePasswordButton.textContent = 'Show';
        }
    });


    // --- Custom Form Validation ---
    // This section handles form submission and performs custom, non-HTML5 validation.
    // It prevents the form from submitting if the input fields are invalid.
    const form = document.getElementById('myForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');

    form.addEventListener('submit', (event) => {
        // Prevent the form from submitting by default.
        event.preventDefault();

        // Clear previous error messages.
        nameError.textContent = '';
        emailError.textContent = '';
        let isValid = true;

        // Validation for the name field (cannot be empty).
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            isValid = false;
        }

        // Validation for the email field (must be a valid format).
        // Using a simple regular expression for a basic email check.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            isValid = false;
        }

        // If all fields are valid, you can submit the form (e.g., via AJAX or a different method).
        if (isValid) {
            alert('Form submitted successfully!');
            form.submit(); // You could also use an AJAX call here instead.
        }
    });
});