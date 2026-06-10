import { Link, useNavigate, useParams } from 'react-router-dom';
import ImageGallery from '../components/ImageGallery.jsx';
import ProtectedImage from '../components/ProtectedImage.jsx';
import { projects } from '../data/projects.js';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <div className="page narrow-page">
        <p className="eyebrow">Not Found</p>
        <h1>프로젝트를 찾을 수 없습니다.</h1>
        <Link className="button primary" to="/works">Back to Works</Link>
      </div>
    );
  }

  return (
    <article className="page project-detail-page">
      <button className="back-button" type="button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <section className="project-hero section-wide">
        <div className="project-hero-info">
          <p className="eyebrow">Project {project.number}</p>
          <h1>{project.title}</h1>
          <p className="project-subtitle">{project.subtitle}</p>

          <dl className="project-info-list">
            <div><dt>Year</dt><dd>{project.year}</dd></div>
            <div><dt>Category</dt><dd>{project.category}</dd></div>
            <div><dt>Location</dt><dd>{project.location}</dd></div>
            <div><dt>Tools</dt><dd>{project.tools.join(' / ')}</dd></div>
          </dl>
        </div>
        <ProtectedImage src={project.coverImage} alt={`${project.title} cover`} className="project-cover" />
      </section>

      <section className="project-overview section">
        <div className="section-label">Overview</div>
        <p>{project.overview}</p>
        <div className="tag-list">
          {project.keywords.map((keyword) => (
            <span key={keyword}>{keyword}</span>
          ))}
        </div>
      </section>

      {project.sections.map((section, index) => (
        <section className="project-section section" key={section.title}>
          <div className="project-section-heading">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
            </div>
          </div>
          <ImageGallery images={section.images} title={section.title} />
        </section>
      ))}

      <section className="next-project section">
        <Link className="button ghost" to="/works">Back to Works</Link>
      </section>
    </article>
  );
}
