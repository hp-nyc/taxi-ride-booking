import { NavLink, Outlet } from "react-router-dom";

function Brand() {
  return (
    <NavLink className="brand" to="/">
      <span className="logo" aria-hidden="true" />
      MetroCab
    </NavLink>
  );
}

export default function Layout() {
  const year = new Date().getFullYear();
  return (
    <>
      <header>
        <nav className="nav">
          <Brand />
          <div className="navlinks">
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/contact">Contacts</NavLink>
            <NavLink className="cta" to="/book">Book a Ride</NavLink>
          </div>
        </nav>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer>© {year} MetroCab</footer>
    </>
  );
}
