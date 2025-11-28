// src/components/Header.jsx
import React from "react";

export default function Header() {
  return (
    <header className="site-header" role="banner">
      <div className="header-inner">
        <h1>KU Student Portal</h1>
        <nav aria-label="Main">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#profile">Profile</a>
        </nav>
      </div>
    </header>
  );
}
