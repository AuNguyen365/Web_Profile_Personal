'use client';

import React from "react";
import { useSkills } from "@/hooks/useSkills";

/**
 * Skills section component
 */
export const SkillsSection: React.FC = () => {
  const { skills, isLoading } = useSkills();

  // TODO: Implement SkillsSection
  // Fetch skills using useSkills hook
  // Group skills by level/category
  // Display skills in appropriate layout
  // Show skill proficiency level
  return (
    <section className="skills-section">
      <h2>Skills</h2>
      {isLoading ? (
        <p>Loading skills...</p>
      ) : (
        <div className="skills-grid">
          {skills?.map((skill) => (
            <div key={skill.id} className="skill-card">
              {skill.name} - {skill.level}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default SkillsSection;
