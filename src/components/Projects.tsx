import { useEffect, useState } from 'react';
import { projects, type Project } from '../data/projects';
import { getProjectsByCategory } from '../utils/projectFilters';
import ProjectCard from './ProjectCard';

const categories = ['All', 'Distributed systems', 'Full-stack development', 'UX research & design'];

export default function Projects() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [expandedProject, setExpandedProject] = useState<string | null>(null);

    const visibleProjects = getProjectsByCategory(projects, selectedCategory);

    function selectCategory(category: string) {
        setSelectedCategory(category);
        setExpandedProject(null);
    }

    function toggleDetails(project: Project) {
        if (expandedProject === project.repo) {
            setExpandedProject(null);
        } else {
            setExpandedProject(project.repo);
        }
    }

    // Keep the details panel keyboard-dismissible.
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setExpandedProject(null);
            }
        }

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <section className="section container" id="projects">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">University projects</p>
                    <h2>
                        Selected work<span>.</span>
                    </h2>
                </div>
                <p>
                    Four projects from my degree, covering implementation, system architecture and
                    human-centred design.
                </p>
            </div>

            <div className="filter-list flex flex-wrap gap-2" aria-label="Filter projects">
                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        aria-pressed={selectedCategory === category}
                        className={selectedCategory === category ? 'filter active' : 'filter'}
                        onClick={() => selectCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="project-grid">
                {visibleProjects.map((project) => (
                    <ProjectCard
                        key={project.repo}
                        project={project}
                        isExpanded={expandedProject === project.repo}
                        onToggleDetails={() => toggleDetails(project)}
                    />
                ))}
            </div>
        </section>
    );
}
