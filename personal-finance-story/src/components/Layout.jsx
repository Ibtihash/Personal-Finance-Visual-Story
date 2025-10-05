import React from 'react';
import { Link } from 'react-router-dom';
import './Layout.css';

function Layout({ children }) {
  return (
    <div className="layout">
      <header className="layout-header">
        <div className="logo">
          <Link to="/" className="logo-link">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              width="40"
              height="40"
              className="logo-icon"
            >
              <circle
                cx="32"
                cy="32"
                r="30"
                fill="#16a34a"
                stroke="#065f46"
                strokeWidth="3"
              />
              <text
                x="50%"
                y="57%"
                textAnchor="middle"
                fill="white"
                fontSize="28"
                fontFamily="Arial"
                fontWeight="bold"
              >
                $
              </text>
            </svg>
            <span className="logo-text">Personal Finance Story</span>
          </Link>
        </div>

        <nav className="nav-links">
          <Link to="/add">Add Expense</Link>
          <Link to="/search">View Expenses</Link>
        </nav>
      </header>

      <main className="layout-main">{children}</main>

      <footer className="layout-footer">
        <p>&copy; 2025 Personal Finance Story. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;
