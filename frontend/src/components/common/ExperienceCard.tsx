'use client';

import React from "react";
import type { Experience } from "@/types/api.types";

interface ExperienceCardProps {
  experience: Experience;
  isAdmin?: boolean;
  onEdit?: (experience: Experience) => void;
  onDelete?: (id: string) => void;
}

/**
 * Experience card component
 */
export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  isAdmin,
  onEdit,
  onDelete,
}) => {
  // TODO: Implement ExperienceCard
  // Display company logo/name
  // Show position and dates
  // Display description
  // Add edit/delete buttons if isAdmin
  // Format date range nicely
  return (
    <div className="experience-card">
      <h3>{experience.position}</h3>
      <p className="company">{experience.company}</p>
      <p className="date">
        {experience.startDate} - {experience.endDate || "Present"}
      </p>
      {experience.description && <p>{experience.description}</p>}
      {isAdmin && (
        <div className="admin-actions">
          <button onClick={() => onEdit?.(experience)}>Edit</button>
          <button onClick={() => onDelete?.(experience.id)}>Delete</button>
        </div>
      )}
    </div>
  );
};

export default ExperienceCard;
