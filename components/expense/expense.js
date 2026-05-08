export function initExpense() {
  const expenseSection = document.getElementById('expense-section');
  const expenseForm = expenseSection.querySelector('.expense-form');
  const expenseName = expenseSection.querySelector('input[placeholder*="Expense"]');
  const expenseAmount = expenseSection.querySelector('input[placeholder*="Amount"]');
  const expenseList = expenseSection.querySelector('.expense-list');
  const totalAmountDisplay = expenseSection.querySelector('.expense-total-amount');
  const emptyState = expenseSection.querySelector('.expense-empty-state');

  let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

  renderAllExpenses();

  expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addExpense();
  });

  function addExpense() {
    const name = expenseName.value.trim();
    const amount = parseFloat(expenseAmount.value.trim());

    if (!name || isNaN(amount) || amount <= 0) return;

    const newExpense = {
      id: Date.now(),
      name,
      amount,
    };

    expenses.push(newExpense);
    saveExpenses();
    renderExpense(newExpense);
    expenseName.value = '';
    expenseAmount.value = '';
    updateTotal();
    updateEmptyState();
  }

  function renderAllExpenses() {
    expenseList.innerHTML = '';
    expenses.forEach((expense) => renderExpense(expense));
    updateTotal();
    updateEmptyState();
  }

  function renderExpense(expense) {
    const li = document.createElement('li');
    li.classList.add('expense-item');
    li.setAttribute('data-id', expense.id);

    li.innerHTML = `
      <div class="expense-item-info">
        <div class="expense-item-name">${expense.name}</div>
        <div class="expense-item-amount">$${expense.amount.toFixed(2)}</div>
      </div>
      <button>Delete</button>
    `;

    li.querySelector('button').addEventListener('click', () => {
      expenses = expenses.filter((e) => e.id !== expense.id);
      li.remove();
      saveExpenses();
      updateTotal();
      updateEmptyState();
    });

    expenseList.appendChild(li);
  }

  function updateTotal() {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    totalAmountDisplay.textContent = `$${total.toFixed(2)}`;
  }

  function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }

  function updateEmptyState() {
    if (expenses.length === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
    }
  }
}

