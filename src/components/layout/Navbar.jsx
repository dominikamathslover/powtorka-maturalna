import { Link, NavLink } from "react-router";
import { FaHome } from "react-icons/fa";
import { MdQuiz } from "react-icons/md";
import { FaPencilAlt } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { ImStatsBars } from "react-icons/im";

export default function Navbar() {
  return (
    <nav>
      <Link to="/" className="nav-link">
        <FaHome className="nav-icon" />
      </Link>
      <NavLink to="/test" className="nav-link">
        <MdQuiz className="nav-icon" />
      </NavLink>
      <NavLink to="/zadania-otwarte" className="nav-link">
        <FaPencilAlt className="nav-icon" />
      </NavLink>
      <NavLink to="/statystyki" className="nav-link">
        <ImStatsBars />
      </NavLink>
      {/* <NavLink to="/logowanie" className="nav-link">
        <FaUserCircle className="nav-icon" />
      </NavLink> */}
    </nav>
  );
}
