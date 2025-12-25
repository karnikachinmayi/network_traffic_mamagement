// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');

    // Clear previous errors
    errorMessage.style.display = 'none';

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (data.success) {
            // Store token in localStorage
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('username', username);
            
            // Redirect to dashboard
            window.location.href = '/dashboard.html';
        } else {
            // Show error message
            errorMessage.textContent = data.message || 'Invalid credentials. Please try again.';
            errorMessage.style.display = 'block';
            errorMessage.classList.add('show');
            
            // Clear password field
            document.getElementById('password').value = '';
        }
    } catch (error) {
        console.error('Login error:', error);
        errorMessage.textContent = 'An error occurred. Please try again.';
        errorMessage.style.display = 'block';
        errorMessage.classList.add('show');
    }
});

// Check if user is already logged in
window.addEventListener('load', function() {
    const token = localStorage.getItem('authToken');
    if (token) {
        // User already logged in, redirect to dashboard
        window.location.href = '/dashboard.html';
    }
});
