function signup() {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters long.');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert('This email is already registered.');
        return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Sign up successful! You can now log in.');
    clearFields();

    window.location.href = 'home.html';
}

function login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(user => user.email === email && user.password === password);

    if (user) {
        alert('Login successful!');
        clearFields();
        console.log('Redirecting to home page...');

        setTimeout(function() {
            window.location.href = 'home.html';
        }, 1000);
    } else {
        alert('Email or password doesn\'t match.');
        console.log('Login failed. Incorrect credentials.');
    }
}

function clearFields() {
    document.getElementById('signup-name').value = '';
    document.getElementById('signup-email').value = '';
    document.getElementById('signup-password').value = '';
    document.getElementById('signup-confirm-password').value = '';
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
}

function toggleForm() {
    const signupForm = document.getElementById('signup-form');
    const loginForm = document.getElementById('login-form');
    const formTitle = document.getElementById('form-title');
    const toggleButton = document.querySelector('.toggle-btn');

    clearFields();

    if (signupForm.style.display === "none" || signupForm.style.display === "") {
        signupForm.style.display = "block";
        loginForm.style.display = "none";
        formTitle.textContent = "Sign Up";
        toggleButton.textContent = "Switch to Log In"; 
    } else {
        signupForm.style.display = "none";   
        loginForm.style.display = "block";    
        formTitle.textContent = "Log In";    
        toggleButton.textContent = "Switch to Sign Up";
    }
}
