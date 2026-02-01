'use client';

import React from "react";
import Link from "next/link";

/**
 * Header/Navigation component
 */
export const Header: React.FC = () => {
  // TODO: Implement Header
  // Render navigation bar
  // Show logo/site name
  // Display navigation links (home, projects, skills, experience, contact)
  // Add mobile menu toggle
  // Show auth button (login/logout) if admin
  return (
    <header className="header">
      <div className="nav-container">
        <div className="logo">Web Profile</div>
        <nav className="nav-menu">
          <Link href="/">Home</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
