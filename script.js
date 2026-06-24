// 1. Selecting HTML elements in JavaScript
const balance = document.getElementById('balance-num');
const income = document.getElementById('income-num');
const expense = document.getElementById('expense-num');
const list = document.getElementById('list');
const form = document.getElementById('exp-form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const search = document.getElementById('search'); 

// 2. Extracting data from LocalStorage
let transactions = localStorage.getItem('transactions') !== null 
    ? JSON.parse(localStorage.getItem('transactions')) 
    : [];

// 3. Function that displays transactions on the screen
function addTransactionDOM(transaction) {
    const sign = transaction.amount < 0 ? '-' : '+';
    const item = document.createElement('li');

    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

    item.innerHTML = `
        ${transaction.text} <span>${sign}$${Math.abs(transaction.amount)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    `;

    list.appendChild(item);
}

// 4. Live updating of Numbers (Balance, Income, Expense)
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    const incomeTotal = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    const expenseTotal = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
    ).toFixed(2);

    balance.innerText = `${total}`;
    income.innerText = `${incomeTotal}`;
    expense.innerText = `${expenseTotal}`;
}

// 5. Function that locks data into the LocalStorage vault.
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// 6. Function to add a new transaction
function addTransaction(e) {
    e.preventDefault();

    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please add a text and amount, brother!');
        return;
    }

    const transaction = {
        id: Math.floor(Math.random() * 100000000),
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);
    addTransactionDOM(transaction);
    
    // Both functions should be called here:
    updateValues();
    updateLocalStorage(); // Saved in the safe.

    text.value = '';
    amount.value = '';
}

// 7. Function to delete a transaction
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    
    updateLocalStorage(); // Updated the safe.
    init();
}

// 8. Master function to launch the app
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
}

// Form and search listeners
form.addEventListener('submit', addTransaction);

search.addEventListener('input', (e) => {
    const searchValue = e.target.value.toLowerCase();
    list.innerHTML = '';
    const filteredTransactions = transactions.filter(transaction => {
        return transaction.text.toLowerCase().includes(searchValue);
    });
    filteredTransactions.forEach(addTransactionDOM);
});

// Most important: `init()` must run as soon as the app opens!
init();