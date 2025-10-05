import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Welcome to Your Personal Finance Story</h1>
        <p>Track your expenses, visualize your spending, and take control of your financial narrative.</p>
      </header>
      <main className="home-main">
        <div className="cta-container">
          <h2>Get Started</h2>
          <p>Begin by adding a new expense or viewing your spending habits.</p>
          <div className="home-buttons">
            <Link to="/add" className="btn btn-primary">Add New Expense</Link>
            <Link to="/search" className="btn btn-secondary">View Expenses</Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
