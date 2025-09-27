document.addEventListener('DOMContentLoaded', function() {
    const termsAccepted = localStorage.getItem('termsAccepted');
    if (termsAccepted === 'true') {
        document.getElementById('checkbox').checked = true;
    }
});

const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const telephone = document.getElementById('phonenumber');
const password = document.getElementById('password');
const confPass = document.getElementById('confirmPassword');

form.addEventListener('submit', e => {
    e.preventDefault(); 
    validateInputs();

    if (isFormValid()) {
        form.submit();
    }
});

function isFormValid() {
    const inputContainers = form.querySelectorAll('.input-box');
    let result = true;
    inputContainers.forEach(container => {
        if (container.classList.contains('error')) {
            result = false;
        }
    });
    return result;
}

const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
}

const setSuccess = element => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
};

const isValidEmail = email => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

const validateInputs = () => {
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const telephoneValue = telephone.value.trim();
    const passwordValue = password.value.trim();
    const confPassValue = confPass.value.trim();

    if (usernameValue === '') {
        setError(username, 'Username is required');
    } else {
        setSuccess(username);
    }

    if (emailValue === '') {
        setError(email, 'Email is required');
    } else if (!email.value.endsWith("@gmail.com") && !email.value.endsWith("@yahoo.com")) {
        setError(email, 'Provide a valid email address');
    } else {
        setSuccess(email);
    }

    if (telephoneValue === '') {
        setError(telephone, 'Phone number is required');
    } else if (!/^\d{12}$/.test(telephoneValue)) {
        setError(telephone, 'Phone number must be 12 digits and numeric.');
    } else {
        setSuccess(telephone);
    }

    if (passwordValue === '') {
        setError(password, 'Password is required');
    } else if (passwordValue.length < 8) {
        setError(password, 'Password must be at least 8 characters.');
    } else {
        setSuccess(password);
    }

    if (confPassValue === '') {
        setError(confPass, 'Please confirm your password');
    } else if (confPassValue !== passwordValue) {
        setError(confPass, "Passwords do not match");
    } else {
        setSuccess(confPass);
    }
}
