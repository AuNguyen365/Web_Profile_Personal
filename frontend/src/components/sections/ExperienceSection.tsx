'use client';

import React from "react";
import { useExperience } from "@/hooks/useExperience";

/**
 * Experience section component
 */
export const ExperienceSection: React.FC = () => {
  const { experience, isLoading } = useExperience();

  // TODO: Implement ExperienceSection
  // Fetch experience using useExperience hook
  // Display timeline or list view
  // Show company, position, dates, description
  // Order by most recent first
  return (
    <section className="experience-section">
      <h2>Experience</h2>
      {isLoading ? (
        <p>Loading experience...</p>
      ) : (
        <div className="experience-list">
          {experience?.map((exp) => (
            <div key={exp.id} className="experience-item">
              <h3>{exp.position}</h3>
              <p>{exp.company}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ExperienceSection;
