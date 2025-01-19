const menu = document.querySelector('#mobile-menu');
const links = document.querySelector('.navbar__menu'); // Correct variable name

menu.addEventListener('click', function () {
  menu.classList.toggle('is-active');
  links.classList.toggle('active'); // Use `links` here, not `menuLinks`
});
// Toggle Password Visibility
const togglePassword = document.getElementById('togglePassword');
const passwordField = document.getElementById('password');

togglePassword.addEventListener('click', () => {
    const type = passwordField.type === 'password' ? 'text' : 'password';
    passwordField.type = type;
    togglePassword.classList.toggle('fa-eye-slash');
});

// Form Validation
document.getElementById('signUpForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const username = document.getElementById('username');
    const password = document.getElementById('password');

    let valid = true;

    // Validate First Name
    if (!firstName.value.trim()) {
        valid = false;
        document.getElementById('firstNameError').textContent = 'First Name is required.';
    } else {
        document.getElementById('firstNameError').textContent = '';
    }

    // Validate Last Name
    if (!lastName.value.trim()) {
        valid = false;
        document.getElementById('lastNameError').textContent = 'Last Name is required.';
    } else {
        document.getElementById('lastNameError').textContent = '';
    }

    // Validate Email
    if (!email.value.trim() || !email.value.includes('@')) {
        valid = false;
        document.getElementById('emailError').textContent = 'Valid Email is required.';
    } else {
        document.getElementById('emailError').textContent = '';
    }

    // Validate Username
    if (!username.value.trim()) {
        valid = false;
        document.getElementById('usernameError').textContent = 'Username is required.';
    } else {
        document.getElementById('usernameError').textContent = '';
    }

    // Validate Password
    if (!password.value.trim() || password.value.length < 8) {
        valid = false;
        document.getElementById('passwordError').textContent = 'Password must be at least 8 characters.';
    } else {
        document.getElementById('passwordError').textContent = '';
    }

    if (valid) {
        alert('Sign-up successful!');
        // Proceed with form submission or server-side processing here
    }
});
// Showing a sign up when clicked
// Tell me why this is not being applied on my html
const form = document.querySelector('.form');
const signUpButton = document.querySelector('#button2');

signUpButton.addEventListener('click', () => {
    form.classList.toggle('visible');
});
// const words = ["Next" ,"Generation", "Restaurant", "i"," a", "shop", "in", "Kigali" ,"city."];
// let index = 0;
// function updateWord() {
//     const wordContainer = document.getElementById("wordContainer");
//     wordContainer.textContent = wordContainer[index];
//     index = (index+1) % words.length;
// }
// setInterval(updateWord,200);