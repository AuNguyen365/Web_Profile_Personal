'use client';

import React from "react";
import { useProject } from "@/hooks/useProjects";

/**
 * Project detail page
 */
export default function ProjectDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { project, isLoading } = useProject(params.id);

  // TODO: Implement ProjectDetailPage
  // Fetch project by ID
  // Display full project details
  // Show images/screenshots
  // Display technologies used
  // Show demo/github links
  // Add navigation to related projects
  return (
    <div className="project-detail-page">
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          <h1>{project?.title}</h1>
          <p>{project?.description}</p>
        </>
      )}
    </div>
  );
}
