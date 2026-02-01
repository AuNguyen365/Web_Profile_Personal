'use client';

import React from "react";
import { useExperience } from "@/hooks/useExperience";
import { ExperienceCard } from "@/components/common/ExperienceCard";

/**
 * Experience page
 */
export default function ExperiencePage() {
  const { experience, isLoading } = useExperience();

  // TODO: Implement ExperiencePage
  // Fetch and display all experience
  // Show timeline view
  // Display chronologically
  // Group by company/role
  return (
    <div className="experience-page">
      <h1>Experience</h1>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="experience-list">
          {experience?.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      )}
    </div>
  );
}
