import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Register } from './pages/Register';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Properties } from './pages/Properties';
import { PropertyDetail } from './pages/PropertyDetail'; // 👈 Import new page component

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Router>
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <a href="/properties" className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-1.5">
            <span className="text-blue-600 text-2xl">🏢</span> MERN<span className="text-blue-600 font-light text-base tracking-widest uppercase">Estate</span>
          </a>
          <nav className="flex items-center gap-6 font-semibold text-sm text-gray-600">
            <a href="/properties" className="hover:text-blue-600 transition-colors">Browse Feed</a>
            <a href="/register" className="hover:text-blue-600 transition-colors">Register</a>
            <a href="/login" className="hover:text-blue-600 transition-colors">Login</a>
            <a href="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm tracking-wide transition-all">Console Dashboard</a>
          </nav>
        </div>
      </header>
      
      <main className="bg-gray-50/50 min-h-[calc(100vh-73px)]">
        <Routes>
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetail />} /> {/* 👈 Open single house route details wrapper */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/properties" />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;