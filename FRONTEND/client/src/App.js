import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Register from "./component1-User/Register";
import Login from "./component1-User/Login";
import ReportGarbage from "./component1-User/ReportGarbage";
import MyReports from "./component1-User/MyReports";
import UserDashboard from "./component1-User/UserDashboard";

import AdminLogin from "./component2-Admin/AdminLogin";
import AdminDashboard from "./component2-Admin/AdminDashboard";

import "./App.css";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">SMARTER CITIES • CLEANER FUTURE</span>
          <h1>Building a Cleaner Tomorrow Starts With You.</h1>
          <p>
            Report waste-filled areas, track collection progress,
            and work together to create a cleaner, healthier community.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="home-btn primary-btn">
              Get Started →
            </Link>
            <Link to="/login" className="home-btn secondary-btn">
              User Login
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-heading">
          <span>WHAT WE OFFER</span>
          <h2>A smarter way to manage waste</h2>
          <p>Simple tools that make community waste management easier.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Report Garbage</h3>
            <p>Submit complaints about garbage-filled areas quickly.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Track Reports</h3>
            <p>Check your submitted reports and their current status.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">♻️</div>
            <h3>Waste Collection</h3>
            <p>Follow the progress from reported to collected.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Admin Management</h3>
            <p>Manage complaints and update collection progress.</p>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <h2>Be part of a cleaner community.</h2>
        <p>Your report can make a difference.</p>
        <Link to="/register" className="home-btn primary-btn">
          Join Us Today →
        </Link>
      </section>

      <footer className="home-footer">
        <h3>♻️ Smart Waste Management</h3>
        <p>Together for a cleaner and greener tomorrow.</p>
        <p>© 2026 Smart Waste Management System</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav className="main-nav">
        <Link to="/" className="brand">♻️ SmartWaste</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
          <Link to="/user-dashboard">User Dashboard</Link>
          <Link to="/admin-login">Admin</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/report" element={<ReportGarbage />} />
        <Route path="/my-reports" element={<MyReports />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;