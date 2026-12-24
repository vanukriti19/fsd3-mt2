import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          Campus Event Hub
        </NavLink>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/events"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Events
          </NavLink>
          <NavLink
            to="/registrations"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Registrations
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
