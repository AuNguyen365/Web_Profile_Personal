'use client';

import React from "react";
import { useSkills } from "@/hooks/useSkills";
import { SkillBadge } from "@/components/common/SkillBadge";

/**
 * Admin skills management page
 */
export default function AdminSkillsPage() {
  const { skills, isLoading } = useSkills();

  // TODO: Implement AdminSkillsPage
  // Display all skills
  // Add create skill button
  // Show edit/delete options
  // Group by level
  return (
    <div className="admin-skills">
      <h1>Manage Skills</h1>
      <button>+ Add Skill</button>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="skills-list">
          {skills?.map((skill) => (
            <SkillBadge key={skill.id} skill={skill} isAdmin />
          ))}
        </div>
      )}
    </div>
  );
}
