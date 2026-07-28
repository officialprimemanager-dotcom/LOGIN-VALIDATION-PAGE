document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Prevent the default form submission (page reload)
    event.preventDefault();

    // Get input values
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const messageDiv = document.getElementById('message');

    // Clear previous message styles
    messageDiv.className = 'message';

    // Basic validation checks
    if (username === '' || password === '') {
        messageDiv.textContent = 'Please fill out all required fields.';
        messageDiv.classList.add('error');
        return;
    }

    if (password.length < 6) {
        messageDiv.textContent = 'Password must be at least 6 characters long.';
        messageDiv.classList.add('error');
        return;
    }

    // If validation passes
    messageDiv.textContent = 'Login successful! Redirecting...';
    messageDiv.classList.add('success');

    // Optional: Reset form after successful submission
    // document.getElementById('loginForm').reset();
});