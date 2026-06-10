import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page narrow-page">
      <p className="eyebrow">404</p>
      <h1>페이지를 찾을 수 없습니다.</h1>
      <Link className="button primary" to="/">Go Home</Link>
    </div>
  );
}
