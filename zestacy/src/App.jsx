import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      {/* Blur Overlay */}
      <div className="blur-overlay"></div>

      {/* Navigation */}
      <nav className="nav-bar">
       <div className="nav-left">
      <a href="#" className="nav-link">Home</a>
       </div>
     <div className="nav-right">
    <a href="#" className="nav-link">Contact</a>
    <a href="#" className="nav-link">Shop</a>
   </div>
    </nav>


      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-logo">
          <img src="src/assets/logo.png" alt="Zestacy Logo" className="logo-image" />
        </div>
        <div className="hero-text">
          <h1 className="hero-title">Zest<br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;For<br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Life.</h1>
          <a href="#" className="hero-button">Learn more ↓</a>
        </div>
      </section>

      {/* Main Content */}
      <section className="main-content">
        <div className="description-section">
          <p className="main-text">
            Zestacy is not your ordinary gum. It’s a gum that transcends the boundaries of reality and takes you to a different dimension.
            A dimension where nothing makes sense, but everything feels right, feels zesty.
            A dimension where you can explore your inner self and discover new possibilities. 
          </p>
        </div>
        <div className="social-section">
          <h2 className="social-heading">Follow our<br />Social media<br />Campaigns.</h2>
          <div className="social-icons">
            <img src="src/assets/instagram.png" alt="Instagram" />
           <img src="src/assets/facebook.png" alt="Instagram" />
            
          </div>
        </div>
      </section>

    

      {/* Footer */}
      <footer className="app-footer">
        <p>Zestacy 2023 inc.</p>
        <a href="#" className="back-up">Back up ↑</a>
      </footer>
    </div>
  );
}
