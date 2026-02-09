 // --- 1. CONFIGURATION ---
        const DB_FILE_NAME = 'credentials.json';

        // --- 2. NAVIGATION LOGIC ---
        function toggleForms() {
            const loginSec = document.getElementById('login-section');
            const regSec = document.getElementById('register-section');
            const headerTitle = document.querySelector('.header h1');
            
            if (loginSec.classList.contains('hidden')) {
                loginSec.classList.remove('hidden');
                regSec.classList.add('hidden');
                headerTitle.innerText = "🌸 Sakura";
                clearErrors();
            } else {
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

        // --- 3. STORAGE LOGIC ---
        function getCredentialsFile() {
            const data = localStorage.getItem(DB_FILE_NAME);
            if (!data) return [];
            return JSON.parse(data);
        }

        function saveToCredentialsFile(usersArray) {
            localStorage.setItem(DB_FILE_NAME, JSON.stringify(usersArray));
        }

        // --- 4. REGISTRATION VALIDATION & HANDLER ---
        function handleRegister(e) {
            e.preventDefault();
            const errBox = document.getElementById('reg-error');
            errBox.innerText = ""; // Clear previous errors

            // Get Values
            const name = document.getElementById('reg-name').value;
            const dob = document.getElementById('reg-dob').value;
            const phone = document.getElementById('reg-phone').value;
            
            // Gender Handling
            const genderM = document.getElementById('reg-gender-m');
            const genderF = document.getElementById('reg-gender-f');
            let gender = "";
            if (genderM.checked) gender = "Male";
            if (genderF.checked) gender = "Female";

            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const confirm = document.getElementById('reg-confirm').value;

            // --- REGEX & VALIDATION RULES ---

            // 1. Full Name > 4 characters
            if (name.length <= 4) {
                errBox.innerText = "Error: Name must be longer than 4 characters.";
                return;
            }

            // 2. DOB needs mm/dd/yyyy format
            // Regex: 2 digits (01-12) / 2 digits (01-31) / 4 digits
            const dobRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|1\d|2\d|3[01])\/\d{4}$/;
            if (!dobRegex.test(dob)) {
                errBox.innerText = "Error: DOB must be in mm/dd/yyyy format.";
                return;
            }

            // 3. Phone number contain only 10 numbers
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(phone)) {
                errBox.innerText = "Error: Phone number must be exactly 10 digits.";
                return;
            }

            // 4. Gender must be selected
            if (!gender) {
                errBox.innerText = "Error: Please select a gender.";
                return;
            }

            // 5. Email needs @ sign (Simple check as requested, or standard regex)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                errBox.innerText = "Error: Invalid email address (must contain @).";
                return;
            }

            // 6. Password need > 6 characters with capital, simple, and symbols
            // Regex: At least one lower, one upper, one symbol, and total length > 6 (so 7+)
            const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{7,}$/;
            if (!passRegex.test(password)) {
                errBox.innerText = "Error: Password must be > 6 chars, with Upper, Lower & Symbol.";
                return;
            }

            // 7. Confirm Password
            if (password !== confirm) {
                errBox.innerText = "Error: Passwords do not match.";
                return;
            }

            // --- SAVE USER ---
            const users = getCredentialsFile();

            // Check if email exists
            if (users.find(u => u.email === email)) {
                errBox.innerText = "Error: Email is already registered.";
                return;
            }

            const newUser = { name, dob, phone, gender, email, password };
            users.push(newUser);
            saveToCredentialsFile(users);

            alert("Registration Successful! Please login.");
            toggleForms(); 
        }

        // --- 5. LOGIN HANDLER ---
        function handleLogin(e) {
            e.preventDefault();
            const errBox = document.getElementById('login-error');
            errBox.innerText = "";

            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            // Simple empty check
            if (!email || !password) {
                errBox.innerText = "Error: Please enter both email and password.";
                return;
            }

            // Load "File"
            const users = getCredentialsFile();

            // Check Credentials
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                console.log("Login Successful");
                window.location.href = "dashboard.html"; 
            } else {
                errBox.innerText = "Error: Invalid email or password. Please Register first.";
            }
        }