import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import LawyerProfile from './components/LawyerProfile';
import AddClient from './components/AddClient';
import Calendar from './components/Calendar';
import AddSession from './components/AddSession';
import LatestIssues from './components/LatestIssues';
import LatestClients from './components/LatestClients';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize AOS animations
    if (window.AOS) {
      window.AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
      });
    }

    // Check if user is already authenticated or coming from home page
    const authStatus = localStorage.getItem('isAuthenticated');
    const skipLogin = localStorage.getItem('skipLogin');
    
    if (authStatus === 'true' || skipLogin === 'true') {
      setIsAuthenticated(true);
      // Clear the skipLogin flag after using it
      localStorage.removeItem('skipLogin');
    }
    
    setLoading(false);
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  };

  if (loading) {
    return (
      <div className="app-container d-flex justify-content-center align-items-center">
        <div className="animated-background"></div>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="animated-background"></div>
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={
              !isAuthenticated ? 
              <LoginPage onLogin={handleLogin} /> : 
              <Navigate to="/profile" replace />
            } 
          />
          <Route 
            path="/profile" 
            element={
              isAuthenticated ? 
              <LawyerProfile onLogout={handleLogout} /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/add-client" 
            element={
              isAuthenticated ? 
              <AddClient /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/calendar" 
            element={
              isAuthenticated ? 
              <Calendar /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/add-session" 
            element={
              isAuthenticated ? 
              <AddSession /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/latest-issues" 
            element={
              isAuthenticated ? 
              <LatestIssues /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/latest-clients" 
            element={
              isAuthenticated ? 
              <LatestClients /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/" 
            element={<Navigate to={isAuthenticated ? "/profile" : "/login"} replace />} 
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
