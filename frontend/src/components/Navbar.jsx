import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="bg-black text-white p-4 flex justify-between">
    <h1 className="font-bold">Ramanand.dev</h1>
    <div className="space-x-4">
      <Link to="/">Home</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/blogs">Blogs</Link>
      <Link to="/contact">Contact</Link>
    </div>
  </nav>
);

export default Navbar;
