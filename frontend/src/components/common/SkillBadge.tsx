'use client';

import React from "react";
import type { Skill } from "@/types/api.types";

interface SkillBadgeProps {
  skill: Skill;
  onDelete?: (id: string) => void;
  isAdmin?: boolean;
}

/**
 * Skill badge component
 */
export const SkillBadge: React.FC<SkillBadgeProps> = ({
  skill,
  onDelete,
  isAdmin,
}) => {
  // TODO: Implement SkillBadge
  // Render skill badge with name and level
  // Color code by level
  // Show delete button if isAdmin
  // Tooltip with full name on hover
  return (
    <div className={`skill-badge skill-${skill.level.toLowerCase()}`}>
      <span>{skill.name}</span>
      {isAdmin && (
        <button onClick={() => onDelete?.(skill.id)} className="delete-btn">
          ×
        </button>
      )}
    </div>
  );
};

export default SkillBadge;
