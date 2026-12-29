import type { Project } from '../data/projects';

export function getProjectsByCategory(projects: Project[], category: string): Project[] {
    if (category === 'All') {
        return projects;
    }

    const matchingProjects: Project[] = [];

    // Keep the original project order when displaying filtered results.
    for (const project of projects) {
        if (project.category === category) {
            matchingProjects.push(project);
        }
    }

    return matchingProjects;
}
