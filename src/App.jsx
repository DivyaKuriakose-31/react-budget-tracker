import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // --- 1. State Management ---
  // Check localStorage first so the user's budget data is retained on refresh!
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  // --- 2. Synchronization with Client-side Storage ---
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  // --- 3. Calculation Logic ---
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);

  // --- 4. User Interaction Handlers ---
  const handleAddExpense = (e) => {
    e.preventDefault(); // Prevents page reload on form submit

    if (!description.trim() || !amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid description and amount!");
      return;
    }

    const newExpense = {
      id: Date.now(), // Unique identifier
      description: description.trim(),
      amount: parseFloat(amount),
    };

    setExpenses([...expenses, newExpense]);
    setDescription(''); // Clear inputs
    setAmount('');
  };

  const handleDeleteExpense = (id) => {
    const updatedExpenses = expenses.filter(expense => expense.id !== id);
    setExpenses(updatedExpenses);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>💰 Budget Tracker</h1>
      </header>

      {/* Overview Balance Card */}
      <div className="balance-card">
        <h2>Total Spent</h2>
        <p className="total-amount">₹{totalExpenses.toFixed(2)}</p>
      </div>

      {/* Expense Input Form */}
      <form className="expense-form" onSubmit={handleAddExpense}>
        <h3>Add New Expense</h3>
        <div className="form-group">
          <input 
            type="text" 
            placeholder="e.g., Groceries, Rent" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="form-group">
          <input 
            type="text" 
            placeholder="Amount (₹)" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <button type="submit" className="submit-btn">Add Expense</button>
      </form>

      {/* Dynamic List Layout */}
      <div className="expense-list-container">
        <h3>Expenditures List</h3>
        {expenses.length === 0 ? (
          <p className="empty-msg">No expenditures tracked yet.</p>
        ) : (
          <ul className="expense-list">
            {expenses.map((expense) => (
              <li key={expense.id} className="expense-item">
                <span>{expense.description}</span>
                <div className="item-right">
                  <span className="item-amount">${expense.amount.toFixed(2)}</span>
                  <button 
                    className="delete-btn" 
                    onClick={() => handleDeleteExpense(expense.id)}
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;