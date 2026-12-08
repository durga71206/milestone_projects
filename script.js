
// 1. Get HTML Elements
const transactionForm = document.getElementById("transaction-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const totalIncomeElement = document.getElementById("total-income");
const totalExpensesElement = document.getElementById("total-expenses");
const balanceElement = document.getElementById("balance");

const transactionList = document.getElementById("transaction-list");
const errorMessage = document.getElementById("error-message");


// 2. Store Transactions
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


// 3. Set Today's Date
dateInput.value = new Date().toISOString().split("T")[0];


// 4. Add Transaction Event
transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get Input Values
    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    // Form Validation
    if (!description || !amountInput.value || !type || !category || !date) {
        errorMessage.textContent = "Please fill all the fields!";
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent = "Amount must be greater than zero!";
        return;
    }

    if (date > new Date().toISOString().split("T")[0]) {
        errorMessage.textContent = "Future dates are not allowed!";
        return;
    }

    errorMessage.textContent = "";

    // Create Transaction Object
    const transaction = {
        id: Date.now().toString(),
        description,
        amount,
        type,
        category,
        date
    };

    // Add to Array
    transactions.push(transaction);

    // Save and Update
    saveTransactions();
    displayTransactions();
    updateSummary();

    // Reset Form
    transactionForm.reset();
    dateInput.value = new Date().toISOString().split("T")[0];

});


// 5. Save Transactions in Local Storage
function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// 6. Display Transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {

        transactionList.innerHTML = `
            <p class="empty-message">
                No transactions yet. Add your first transaction!
            </p>
        `;

        return;
    }

    transactions.forEach(({ id, description, amount, type, category, date }) => {

        const transactionItem = document.createElement("div");

        transactionItem.className = `transaction-item ${type}`;

        const sign = type === "income" ? "+" : "-";

        transactionItem.innerHTML = `
            <div class="transaction-details">
                <h3>${escapeHTML(description)}</h3>
                <p>${escapeHTML(category)} | ${escapeHTML(date)}</p>
            </div>

            <div class="transaction-actions">
                <strong class="${type}">
                    ${sign}₹${amount.toFixed(2)}
                </strong>

                <button
                    type="button"
                    class="delete-btn"
                    data-id="${id}"
                    aria-label="Delete ${escapeHTML(description)}">
                    Delete
                </button>
            </div>
        `;

        transactionList.appendChild(transactionItem);

    });

}


// 7. Prevent HTML Injection in Text
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// 8. Delete Transaction
transactionList.addEventListener("click", function(event) {

    const deleteButton = event.target.closest(".delete-btn");

    if (!deleteButton) {
        return;
    }

    const transactionId = deleteButton.dataset.id;

    transactions = transactions.filter(
        transaction => transaction.id !== transactionId
    );

    saveTransactions();
    displayTransactions();
    updateSummary();

});


// 9. Calculate Total Income, Expenses and Balance
function updateSummary() {

    const totalIncome = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const totalExpenses = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = totalIncome - totalExpenses;

    totalIncomeElement.textContent = `₹${totalIncome.toFixed(2)}`;

    totalExpensesElement.textContent = `₹${totalExpenses.toFixed(2)}`;

    balanceElement.textContent = `₹${balance.toFixed(2)}`;

}


// 10. Load Saved Transactions
displayTransactions();
updateSummary();
