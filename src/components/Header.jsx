import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <h2>This is our Header</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/event">Our Events</Link>
      </nav>
    </>
  );
}

export default Header;