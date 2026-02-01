'use client';

import React from "react";
import Link from "next/link";

/**
 * Footer component
 */
export const Footer: React.FC = () => {
  // TODO: Implement Footer
  // Render footer section
  // Display social media links
  // Show copyright information
  // Add quick links
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link href="/">Home</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-section">
          <h4>Social Media</h4>
          {/* TODO: Add social links */}
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Web Profile. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
