import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <div className="logo">
        <img src="/grow.jpg" alt="logo" />
        Tech Grow
      </div>

      <div>
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>

        <select>
          <option>Select Course</option>
          <option>Web Development</option>
          <option>Python</option>
          <option>JavaScript</option>
          <option>UI/UX Design</option>
        </select>
      </div>
    </nav>
  );
}

export default Navbar;
