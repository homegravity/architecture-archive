export default function Contact() {
  return (
    <div className="page contact-page narrow-page">
      <p className="eyebrow">Contact</p>
      <h1>Contact & Copyright</h1>
      <p>
        포트폴리오 문의, 협업, PDF 요청 등을 위한 연락처를 배치하는 페이지입니다.
      </p>

      <div className="contact-box">
        <p><strong>Email</strong><br />example@email.com</p>
        <p><strong>Instagram</strong><br />@architecture.archive</p>
      </div>

      <div className="copyright-box">
        <h2>Copyright Notice</h2>
        <p>
          본 사이트의 이미지, 도면, 텍스트는 제작자의 저작물이며 무단 복제, 배포, 저장, 상업적 사용을 금지합니다.
        </p>
      </div>
    </div>
  );
}
