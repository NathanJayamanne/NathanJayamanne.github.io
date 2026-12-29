import type { Project } from '../data/projects';
import { github } from '../data/links';
import Arrow from './Arrow';
import ProjectDiagram from './ProjectDiagram';
import TagList from './TagList';

interface ProjectCardProps {
    project: Project;
    isExpanded: boolean;
    onToggleDetails: () => void;
}

export default function ProjectCard({ project, isExpanded, onToggleDetails }: ProjectCardProps) {
    const detailsId = 'detail-' + project.repo;
    const repositoryUrl = github + '/' + project.repo;

    return (
        <article className="project-card">
            <ProjectDiagram type={project.type} />
            <div className="card-content">
                <div className="project-meta">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <TagList tags={project.tags} />

                <div className="card-bottom">
                    <div className="metric">
                        <strong>{project.metric}</strong>
                        <span>{project.metricLabel}</span>
                    </div>
                    <button
                        type="button"
                        className="detail-button"
                        aria-expanded={isExpanded}
                        aria-controls={detailsId}
                        onClick={onToggleDetails}
                    >
                        {isExpanded ? 'Less −' : 'Details +'}
                    </button>
                    <a className="repo-link" href={repositoryUrl} target="_blank" rel="noreferrer">
                        GitHub <Arrow />
                    </a>
                </div>

                <div id={detailsId} className="project-detail" hidden={!isExpanded}>
                    {project.detail}
                </div>
            </div>
        </article>
    );
}
