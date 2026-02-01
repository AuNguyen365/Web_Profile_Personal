'use client';

import React from "react";
import { useSkills } from "@/hooks/useSkills";
import { SkillBadge } from "@/components/common/SkillBadge";

/**
 * Skills page
 */
export default function SkillsPage() {
  const { skills, isLoading } = useSkills();

  // TODO: Implement SkillsPage
  // Fetch and display all skills
  // Group by proficiency level
  // Show skill categories
  // Add skill statistics/charts
  return (
    <div className="skills-page">
      <h1>Skills</h1>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="skills-list">
          {skills?.map((skill) => (
            <SkillBadge key={skill.id} skill={skill} />
          ))}
        </div>
      )}
    </div>
  );
}
