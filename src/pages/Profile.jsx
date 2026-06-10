import ProtectedImage from '../components/ProtectedImage.jsx';

export default function Profile() {
  const tools = ['Rhino', 'AutoCAD', 'Revit', 'SketchUp', 'Photoshop', 'Illustrator', 'InDesign', 'Enscape'];

  return (
    <div className="page profile-page">
      <section className="profile-layout section-wide">
        <ProtectedImage src="/images/profile/profile.svg" alt="Profile placeholder" className="profile-image" />
        <div className="profile-copy">
          <p className="eyebrow">Profile</p>
          <h1>Architecture Student</h1>
          <p>
            도시의 맥락, 사람의 이동, 공간의 분위기를 관찰하며 설계 작업을 진행하는 건축학과 학생의 온라인 아카이브입니다.
          </p>
          <p>
            이 페이지에는 추후 친구의 실제 소개, 학교, 관심 분야, 사용 툴, 연락처 등을 입력하면 됩니다.
          </p>
          <div className="tool-list">
            {tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
