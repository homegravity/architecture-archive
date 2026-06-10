import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import ProtectedImage from '../components/ProtectedImage.jsx';
import { projects } from '../data/projects.js';

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="page home-page">
      <section className="hero section-wide">
        <div className="hero-copy">
          <p className="eyebrow">Online Exhibition / Selected Works</p>
          <h1>Architecture Works Archive</h1>
          <p className="hero-description">
            공간을 설계하는 과정과 결과를 기록한 온라인 전시관입니다. 도면, 모형, 렌더링, 설계 과정을 차분하게 감상할 수 있도록 구성했습니다.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/works">Enter Exhibition</Link>
            <Link className="button ghost" to="/profile">View Profile</Link>
          </div>
        </div>
        <div className="hero-visual">
          <ProtectedImage src="/images/project-01/cover.svg" alt="Architecture exhibition cover" />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <p className="eyebrow">Featured Works</p>
          <h2>Selected Projects</h2>
          <Link className="text-link" to="/works">View all works →</Link>
        </div>
        <div className="project-grid featured-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} isLarge={index === 0} />
          ))}
        </div>
      </section>
    </div>
  );
}
