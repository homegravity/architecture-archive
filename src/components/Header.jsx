import { NavLink, Link } from 'react-router-dom';

const navItems = [
  { to: '/profile', label: 'Profile' },
  { to: '/works', label: 'Works' },
  { to: '/etc', label: 'Etc' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Go to home">
        <span className="brand-mark">AA</span>
        <span className="brand-text">Architecture Archive</span>
      </Link>

      <nav className="nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
