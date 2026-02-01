'use client';

import React from "react";
import { useUserProjects } from "@/hooks/useProjects";
import { ProjectCard } from "@/components/common/ProjectCard";

/**
 * Admin projects management page
 */
export default function AdminProjectsPage() {
  const { projects, isLoading } = useUserProjects();

  // TODO: Implement AdminProjectsPage
  // Display all user projects
  // Add create project button
  // Show edit/delete options for each project
  // Display project statistics
  return (
    <div className="admin-projects">
      <h1>Manage Projects</h1>
      <button>+ New Project</button>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="projects-list">
          {projects?.map((project) => (
            <ProjectCard key={project.id} project={project} isAdmin />
          ))}
        </div>
      )}
    </div>
  );
}
