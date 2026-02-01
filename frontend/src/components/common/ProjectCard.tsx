'use client';

import React from "react";
import Link from "next/link";
import type { Project } from "@/types/api.types";

interface ProjectCardProps {
  project: Project;
  isAdmin?: boolean;
  onEdit?: (project: Project) => void;
  onDelete?: (id: string) => void;
}

/**
 * Project card component for displaying projects
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  isAdmin,
  onEdit,
  onDelete,
}) => {
  // TODO: Implement ProjectCard
  // Display project image/thumbnail
  // Show project title and description
  // Display technologies used
  // Show demo/github links
  // Add edit/delete buttons if isAdmin
  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {isAdmin && (
        <div className="admin-actions">
          <button onClick={() => onEdit?.(project)}>Edit</button>
          <button onClick={() => onDelete?.(project.id)}>Delete</button>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
