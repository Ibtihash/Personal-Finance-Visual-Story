import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import AddExpense from './components/AddExpense';
import SearchExpense from './components/SearchExpense';
import Layout from './components/Layout';
import './App.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddExpense />} />
        <Route path="/search" element={<SearchExpense />} />
      </Routes>
    </Layout>
  );
}

export default App;