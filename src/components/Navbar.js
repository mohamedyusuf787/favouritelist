import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Students</Link>
      <Link to="/favourites">Favourites</Link>
    </nav>
  );
}

export default Navbar;
