import { Link } from 'react-router-dom';
import ProtectedImage from './ProtectedImage.jsx';

export default function ProjectCard({ project, isLarge = false }) {
  return (
    <article className={isLarge ? 'project-card large' : 'project-card'}>
      <Link to={`/works/${project.id}`} className="project-card-link">
        <ProtectedImage src={project.thumbnail} alt={`${project.title} thumbnail`} />
        <div className="project-card-meta">
          <span className="project-number">{project.number}</span>
          <div>
            <h3>{project.title}</h3>
            <p>{project.year} / {project.category}</p>
            <p className="project-keywords">{project.keywords.join(' · ')}</p>
          </div>
        </div>
      </Link>
    </article>
  );
}
