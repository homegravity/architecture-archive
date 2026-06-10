import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import { categories, projects } from '../data/projects.js';

export default function Works() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="page works-page">
      <section className="page-intro">
        <p className="eyebrow">Works</p>
        <h1>Project Collection</h1>
        <p>
          대표 이미지를 통해 작품을 먼저 둘러보고, 작품을 클릭하면 상세 설명과 이미지 아카이브를 확인할 수 있습니다.
        </p>
      </section>

      <section className="filter-bar" aria-label="Project category filter">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={selectedCategory === category ? 'filter-button active' : 'filter-button'}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </section>

      <section className="project-grid works-grid">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} isLarge={index % 5 === 0} />
        ))}
      </section>
    </div>
  );
}
