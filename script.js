/* ==================================================
   AUTHENTICATION FUNCTIONS (BACKEND)
================================================== */

function isLoggedIn() {
    return true; // session handled by PHP
}

function logout() {
    fetch("backend/logout.php")
        .then(() => window.location.href = "login.html");
}

function checkAuth() {
    const path = window.location.pathname.split('/').pop();
    if (['login.html', 'register.html', 'welcome.html'].includes(path)) return;
}

/* ==================================================
   REGISTER USER (BACKEND)
================================================== */

function registerUser() {
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value;
    const errorDiv = document.getElementById("regError");

    errorDiv.style.display = "none";

    if (!username || !password) {
        errorDiv.innerText = "Please fill in all fields.";
        errorDiv.style.display = "block";
        return;
    }

    fetch("backend/register.php", {
        method: "POST",
        body: new URLSearchParams({
            username: username,
            password: password
        })
    })
    .then(res => res.text())
    .then(data => {
        if (data === "success") {
            window.location.href = "login.html";
        } else {
            errorDiv.innerText = "Username already exists.";
            errorDiv.style.display = "block";
        }
    });
}

/* ==================================================
   LOGIN USER (BACKEND)
================================================== */

function loginUser() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
    const errorDiv = document.getElementById("loginError");

    errorDiv.style.display = "none";

    fetch("backend/login.php", {
        method: "POST",
        body: new URLSearchParams({
            username: username,
            password: password
        })
    })
    .then(res => res.text())
    .then(data => {
        if (data === "success") {
            window.location.href = "dashboard.html";
        } else {
            errorDiv.innerText = "Invalid username or password.";
            errorDiv.style.display = "block";
        }
    });
}

/* ==================================================
   SIDEBAR TOGGLE
================================================== */

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const content = document.querySelector('.content');
    if (sidebar && content) {
        sidebar.classList.toggle('collapsed');
        content.classList.toggle('shifted');
    }
}

/* ==================================================
   FORM VALIDATION
================================================== */

function validateForm() {
    const amount = document.getElementById("amount").value;
    const date = document.getElementById("date").value;
    const errorDiv = document.getElementById("formError");

    errorDiv.style.display = "none";

    if (!amount || amount <= 0) {
        errorDiv.innerText = "Please enter a valid positive amount.";
        errorDiv.style.display = "block";
        return false;
    }

    if (!date) {
        errorDiv.innerText = "Please select a date.";
        errorDiv.style.display = "block";
        return false;
    }

    return true;
}

/* ==================================================
   ADD TRANSACTION (BACKEND)
================================================== */

function addTransaction() {
    if (!validateForm()) return;

    fetch("backend/add_transaction.php", {
        method: "POST",
        body: new URLSearchParams({
            type: document.getElementById("type").value,
            amount: document.getElementById("amount").value,
            category: document.getElementById("category").value,
            date: document.getElementById("date").value,
            notes: document.getElementById("notes").value
        })
    })
    .then(() => {
        alert("Transaction Added!");
        window.location.href = "dashboard.html";
    });
}

/* ==================================================
   LOAD TRANSACTIONS (BACKEND)
================================================== */

function loadHistory() {
    const table = document.getElementById("historyTable");
    if (!table) return;

    table.innerHTML = "";

    fetch("backend/get_transactions.php")
        .then(res => res.json())
        .then(data => {
            data.forEach(t => {
                table.innerHTML += `
                    <tr>
                        <td>${t.date}</td>
                        <td>${t.type}</td>
                        <td>${t.category}</td>
                        <td>${t.amount} SAR</td>
                        <td>${t.notes}</td>
                    </tr>
                `;
            });
        });
}

/* ==================================================
   PAGE LOAD
================================================== */

document.addEventListener("DOMContentLoaded", () => {
    checkAuth();
    if (window.location.pathname.includes("history.html")) {
        loadHistory();
    }
});
