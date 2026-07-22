// Analyze all extracted projects and calculate project quality metrics
const analyzeProjects = (projects = []) => {
  const analysis = {
    totalProjects: projects.length,
    averageTechnologies: 0,
    strongProjects: 0,
    weakProjects: 0,
  };

  // Return default values if no projects are available
  if (projects.length === 0) {
    return analysis;
  }

  let technologyCount = 0;

  // Classify each project based on technologies used and description quality
  for (const project of projects) {
    technologyCount += project.technologies.length;

    if (project.technologies.length >= 4 && project.description.length >= 120) {
      analysis.strongProjects++;
    } else {
      analysis.weakProjects++;
    }
  }

  analysis.averageTechnologies = Number(
    (technologyCount / projects.length).toFixed(1),
  );

  return analysis;
};

module.exports = analyzeProjects;
