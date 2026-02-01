'use client';

import React from "react";
import { useProjects } from "@/hooks/useProjects";

/**
 * Projects section component
 */
export const ProjectsSection: React.FC = () => {
  const { projects, isLoading } = useProjects();

  // TODO: Implement ProjectsSection
  // Fetch projects using useProjects hook
  // Display loading state
  // Render projects in grid/card layout
  // Add filtering/sorting options
  // Link to detail view
  return (
    <section className="projects-section">
      <h2>Projects</h2>
      {isLoading ? (
        <p>Loading projects...</p>
      ) : (
        <div className="projects-grid">
          {projects?.map((project) => (
            <div key={project.id} className="project-card">
              {project.title}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
