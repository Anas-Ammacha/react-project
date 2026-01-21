import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import LawyerProfile from './components/LawyerProfile';
import AddClient from './components/AddClient';
import AddCase from './components/AddCase';
import Calendar from './components/Calendar';
import AddSession from './components/AddSession';
import LatestIssues from './components/LatestIssues';
import LatestClients from './components/LatestClients';
import Admin from './components/Admin';  
import ChatBot from './components/ChatBot';
import InheritanceSystem from './components/InheritanceSystem';
import TemplateGenerator from './components/TemplateGenerator';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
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

    // Check if user is already authenticated (must have valid token)
    const authStatus = localStorage.getItem('isAuthenticated');
    const storedRole = localStorage.getItem('userRole');
    const token = localStorage.getItem('token');
    
    // Only authenticate if user has a valid token
    if (authStatus === 'true' && token) {
      setIsAuthenticated(true);
      setUserRole(storedRole);
    } else {
      // Clear any stale auth data
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('skipLogin');
    }
    
    setLoading(false);
  }, []);

  const handleLogin = (role) => {
    setIsAuthenticated(true);
    setUserRole(role);
    localStorage.setItem('isAuthenticated', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    localStorage.removeItem('userEmail');
  };

  // Determine default route based on role
  const getDefaultRoute = () => {
    if (userRole === 'Admin') {
      return '/admin';
    }
    return '/profile';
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
              <Navigate to={getDefaultRoute()} replace />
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
            path="/add-case" 
            element={
              isAuthenticated ? 
              <AddCase /> : 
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
            path="/admin" 
            element={
              isAuthenticated ? 
              <Admin /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/chatbot" 
            element={
              isAuthenticated ? 
              <ChatBot /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/inheritance-system" 
            element={
              isAuthenticated ? 
              <InheritanceSystem /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/template-generator" 
            element={
              isAuthenticated ? 
              <TemplateGenerator /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/template-generator/:templateId" 
            element={
              isAuthenticated ? 
              <TemplateGenerator /> : 
              <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/" 
            element={<Navigate to={isAuthenticated ? getDefaultRoute() : "/login"} replace />} 
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
