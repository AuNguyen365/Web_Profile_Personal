'use client';

import React from "react";

/**
 * Admin layout wrapper
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Implement AdminLayout
  // Check admin authorization
  // Render admin sidebar/navigation
  // Display admin content area
  // Add logout button
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        {/* TODO: Admin navigation */}
      </aside>
      <main className="admin-content">{children}</main>
    </div>
  );
}
