const notes = [
  { title: 'Sketch Notes', text: '초기 아이디어, 손스케치, 공간 메모를 모아두는 영역입니다.' },
  { title: 'Model Making', text: '모형 제작 과정과 재료 실험 이미지를 정리할 수 있습니다.' },
  { title: 'Field Trip', text: '답사 사진, 관찰 기록, 건축적 레퍼런스를 블로그처럼 남길 수 있습니다.' },
];

export default function Etc() {
  return (
    <div className="page etc-page">
      <section className="page-intro">
        <p className="eyebrow">Etc</p>
        <h1>Notes & Archive</h1>
        <p>
          작품 외의 스케치, 모형 제작, 답사 사진, 작업 노트를 기록하는 공간입니다.
        </p>
      </section>

      <section className="note-grid">
        {notes.map((note, index) => (
          <article className="note-card" key={note.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h2>{note.title}</h2>
            <p>{note.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
