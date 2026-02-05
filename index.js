
// --- 1. CONFIGURATION ---
// Simulating a file path by using LocalStorage Key
const DB_FILE_NAME = 'credentials.json';

// --- 2. NAVIGATION LOGIC ---
function toggleForms() {
    const loginSec = document.getElementById('login-section');
    const regSec = document.getElementById('register-section');
    const headerTitle = document.querySelector('.header h1');

    // Simple display toggle
    if (loginSec.classList.contains('hidden')) {
        // Show Login
        loginSec.classList.remove('hidden');
        regSec.classList.add('hidden');
        headerTitle.innerText = "🌸 Sakura";
        clearErrors();
    } else {
        // Show Register
        loginSec.classList.add('hidden');
        regSec.classList.remove('hidden');
        headerTitle.innerText = "🌸 Join Sakura";
        clearErrors();
    }
}

function clearErrors() {
    document.getElementById('login-error').innerText = "";
    document.getElementById('reg-error').innerText = "";
}

// --- 3. STORAGE LOGIC (MOCKING JSON FILE) ---
function getCredentialsFile() {
    const data = localStorage.getItem(DB_FILE_NAME);
    if (!data) {
        return []; // Return empty array if file doesn't exist
    }
    return JSON.parse(data);
}

function saveToCredentialsFile(usersArray) {
    localStorage.setItem(DB_FILE_NAME, JSON.stringify(usersArray));
}

// --- 4. REGISTRATION HANDLER ---
function handleRegister(e) {
    e.preventDefault();
    const errBox = document.getElementById('reg-error');

    // Get Values
    const name = document.getElementById('reg-name').value;
    const dob = document.getElementById('reg-dob').value;
    const phone = document.getElementById('reg-phone').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    // Basic Validation
    if (password !== confirm) {
        errBox.innerText = "Passwords do not match.";
        return;
    }

    // Load "File"
    const users = getCredentialsFile();

    // Check if email exists
    const exists = users.find(u => u.email === email);
    if (exists) {
        errBox.innerText = "Email is already registered.";
        return;
    }

    // Create User Object
    const newUser = {
        name: name,
        dob: dob,
        phone: phone,
        gender: gender,
        email: email,
        password: password // In a real app, never store plain text passwords!
    };

    // Save to "File"
    users.push(newUser);
    saveToCredentialsFile(users);

    // Success feedback and redirect to login
    alert("Registration Successful! Please login.");
    toggleForms(); // Go back to login screen
}

// --- 5. LOGIN HANDLER ---
function handleLogin(e) {
    e.preventDefault();
    const errBox = document.getElementById('login-error');

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Load "File" to check credentials
    const users = getCredentialsFile();

    // Check Credentials
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // SUCCESS
        console.log("Login Successful for:", user.name);

        // Navigate to dashboard
        // NOTE: In this preview environment, this file might not exist.
        // But this matches the requirement: "navigates to dashboard.html"
        window.location.href = "dashboard.html";
    } else {
        // FAILURE
        errBox.innerText = "Invalid email or password.";
    }
}
