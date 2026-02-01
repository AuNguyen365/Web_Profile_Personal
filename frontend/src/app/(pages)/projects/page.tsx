'use client';

import React from "react";
import { useProjects } from "@/hooks/useProjects";
import { ProjectCard } from "@/components/common/ProjectCard";

/**
 * Projects page - display all projects
 */
export default function ProjectsPage() {
  const { projects, isLoading } = useProjects();

  // TODO: Implement ProjectsPage
  // Fetch all projects
  // Display projects in grid/list
  // Add filtering by technology/year
  // Add sorting options
  // Show project details on click
  return (
    <div className="projects-page">
      <h1>Projects</h1>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="projects-grid">
          {projects?.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
