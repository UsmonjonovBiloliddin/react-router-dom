import { Link, NavLink } from "react-router-dom";
import "./Navbar.scss";

const Navbar = () => {
  return (
    <div className="Navbar">
      <div className="logo">
        <h1>Logo</h1>
      </div>
      <ul>
        <NavLink to={"/"}>
          <li>Home</li>
        </NavLink>
        <NavLink to={"/About"}>
          <li>About</li>
        </NavLink>
        <NavLink to={"/Service"}>
          <li>Service</li>
        </NavLink>
      </ul>
      <button>Contact</button>
    </div>
  );
};

export default Navbar;
