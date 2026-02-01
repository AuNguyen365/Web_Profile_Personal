'use client';

import React from "react";
import { useExperience } from "@/hooks/useExperience";
import { ExperienceCard } from "@/components/common/ExperienceCard";

/**
 * Admin experience management page
 */
export default function AdminExperiencePage() {
  const { experience, isLoading } = useExperience();

  // TODO: Implement AdminExperiencePage
  // Display all experience
  // Add create experience button
  // Show edit/delete options
  // Display chronologically
  return (
    <div className="admin-experience">
      <h1>Manage Experience</h1>
      <button>+ Add Experience</button>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="experience-list">
          {experience?.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} isAdmin />
          ))}
        </div>
      )}
    </div>
  );
}
