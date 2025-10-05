import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddExpense.css';

function AddExpense() {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const navigate = useNavigate();

  const addExpense = (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0 || description.trim() === '') return;

    const newExpense = { description, amount: parsedAmount, date };

    fetch('http://localhost:4000/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newExpense),
    })
      .then((res) => res.json())
      .then(() => {
        setAmount('');
        setDescription('');
        navigate('/search'); // Redirect to search view after adding
      })
      .catch((err) => console.error('Error adding expense:', err));
  };

  return (
    <div className="add-expense-container">
      <div className="form-container">
        <h2>Add New Expense</h2>
        <form onSubmit={addExpense}>
          <input
            type="text"
            placeholder="Expense description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">+ Add Expense</button>
        </form>
      </div>
    </div>
  );
}

export default AddExpense;
