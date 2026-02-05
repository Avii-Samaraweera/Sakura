// --- 1. SEARCH FUNCTIONALITY ---
        function filterCourses() {
            const input = document.getElementById('search-input');
            const filter = input.value.toLowerCase();
            const grid = document.getElementById('course-list');
            const cards = grid.getElementsByClassName('course-card');

            for (let i = 0; i < cards.length; i++) {
                const title = cards[i].getElementsByClassName('card-title')[0];
                if (title) {
                    const txtValue = title.textContent || title.innerText;
                    if (txtValue.toLowerCase().indexOf(filter) > -1) {
                        cards[i].style.display = "";
                    } else {
                        cards[i].style.display = "none";
                    }
                }
            }
        }

        // --- 2. ENROLL FUNCTIONALITY (Mock) ---
        function enroll(courseName) {
            alert("Success! You have enrolled in the " + courseName + " course.");
        }

        // --- 3. LOGOUT FUNCTIONALITY ---
        function logout() {
            // In a real app, clear session data here
            // window.sessionStorage.clear(); 
            window.location.href = "index.html";
        }
