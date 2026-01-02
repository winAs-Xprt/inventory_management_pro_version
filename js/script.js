// DUMMY USER DATA (No API Connection)
const DUMMY_USERS = [
    {
        id: 1,
        username: 'Admin User',
        email: 'admin@inventory.com',
        password: 'admin123',
        type: 1
    },
    {
        id: 2,
        username: 'Manager User',
        email: 'manager@inventory.com',
        password: 'manager123',
        type: 1
    },
    {
        id: 3,
        username: 'Viewer User',
        email: 'viewer@inventory.com',
        password: 'viewer123',
        type: 2
    }
];

// DOM Elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberMeCheckbox = document.getElementById('rememberMe');
const passwordToggle = document.getElementById('passwordToggle');
const passwordToggleIcon = document.getElementById('passwordToggleIcon');
const forgotPasswordLink = document.getElementById('forgotPassword');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const loginButton = document.querySelector('.login-button');

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
        window.location.href = 'dashboard.html';
        return;
    }

    // Load saved credentials if "Remember me" was checked
    const savedEmail = localStorage.getItem('savedEmail');
    const savedPassword = localStorage.getItem('savedPassword');
    
    if (savedEmail && savedPassword) {
        emailInput.value = savedEmail;
        passwordInput.value = savedPassword;
        rememberMeCheckbox.checked = true;
    }

    // Initialize AOS animations
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50
    });

    // Add input focus animations
    addInputAnimations();
});

// Input focus animations
function addInputAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach(group => {
        const input = group.querySelector('.form-input');
        
        input.addEventListener('focus', () => {
            group.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            group.classList.remove('focused');
            if (input.value.trim() !== '') {
                group.classList.add('has-content');
            } else {
                group.classList.remove('has-content');
            }
        });

        // Check on load if input has value
        if (input.value.trim() !== '') {
            group.classList.add('has-content');
        }
    });
}

// Toggle password visibility
passwordToggle.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        passwordToggleIcon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        passwordToggleIcon.classList.replace('fa-eye-slash', 'fa-eye');
    }
});

// Forgot password handler
forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Please contact support to reset your password', false);
});

// Show toast notification
function showToast(message, isError = false) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    if (isError) {
        toast.querySelector('i').className = 'fas fa-exclamation-circle';
        toast.classList.remove('success');
        toast.classList.add('error');
    } else {
        toast.querySelector('i').className = 'fas fa-check-circle';
        toast.classList.remove('error');
        toast.classList.add('success');
    }
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Handle form submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const rememberMe = rememberMeCheckbox.checked;
    
    // Validate inputs
    if (!email || !password) {
        showToast('Please enter both email and password', true);
        return;
    }

    // Show loading state
    loginButton.disabled = true;
    loginButton.classList.add('loading');
    
    // Simulate API delay
    setTimeout(() => {
        // Find user in dummy data
        const user = DUMMY_USERS.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Check if user type is authorized (type 1)
            if (user.type !== 1) {
                showToast('Access denied. Your account type is not authorized.', true);
                loginButton.disabled = false;
                loginButton.classList.remove('loading');
                return;
            }
            
            // Save user data to localStorage
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userId', user.id);
            localStorage.setItem('username', user.username);
            localStorage.setItem('userEmail', user.email);
            localStorage.setItem('userType', user.type);
            
            // Save credentials if "Remember me" is checked
            if (rememberMe) {
                localStorage.setItem('savedEmail', email);
                localStorage.setItem('savedPassword', password);
            } else {
                localStorage.removeItem('savedEmail');
                localStorage.removeItem('savedPassword');
            }
            
            // Show success message
            showToast('Login successful! Redirecting...', false);
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            // Invalid credentials
            showToast('Invalid email or password', true);
            loginButton.disabled = false;
            loginButton.classList.remove('loading');
        }
    }, 1000); // 1 second delay to simulate API call
});
