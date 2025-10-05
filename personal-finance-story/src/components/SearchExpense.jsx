import React, { useState, useEffect, useMemo } from 'react';
import './SearchExpense.css';

// ✅ Helper: Month name
const getMonthName = (date) =>
  new Date(date).toLocaleString('default', { month: 'long' });

function SearchExpense() {
  const [expenses, setExpenses] = useState([]);
  const [filterMonth, setFilterMonth] = useState('All');

  // ✅ Fetch data
  useEffect(() => {
    fetch('http://localhost:4000/api/expenses')
      .then((res) => res.json())
      .then((data) => setExpenses(data))
      .catch((err) => console.error('Error fetching expenses:', err));
  }, []);

  // ✅ Filtered data
  const filteredExpenses = useMemo(() => {
    if (filterMonth === 'All') return expenses;
    return expenses.filter(
      (exp) => getMonthName(new Date(exp.date)) === filterMonth
    );
  }, [expenses, filterMonth]);

  const uniqueMonths = [
    'All',
    ...Array.from(
      new Set(expenses.map((exp) => getMonthName(new Date(exp.date))))
    ),
  ];

  return (
    <div className="search-expense-container">
      <div className="filter-container">
        <h2>Filter by Month</h2>
        <select
          value={filterMonth}
          onChange={(e) => setFilterMonth(e.target.value)}
        >
          {uniqueMonths.map((month) => (
            <option key={month} value={month}>
              {month}
            </option>
          ))}
        </select>
      </div>
      <div className="expense-list-container">
        <h2>Recent Expenses</h2>
        <div className="expense-list">
          {filteredExpenses.map((exp) => (
            <div key={exp._id} className="expense-item">
              <div>
                <p className="expense-description">{exp.description}</p>
                <p className="expense-date">{new Date(exp.date).toLocaleDateString()}</p>
              </div>
              <p className="expense-amount">Rs.{exp.amount.toFixed(2)}</p>
            </div>
          ))}
          {filteredExpenses.length === 0 && (
            <p className="no-expenses">No expenses to display.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchExpense;