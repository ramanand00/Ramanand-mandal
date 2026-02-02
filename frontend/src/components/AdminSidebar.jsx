import { Link } from "react-router-dom";

const AdminSidebar = () => (
  <div className="w-64 bg-gray-900 text-white p-6 min-h-screen">
    <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
    <ul className="space-y-3">
      <li><Link to="/admin/dashboard">Dashboard</Link></li>
      <li><Link to="/admin/projects">Projects</Link></li>
      <li><Link to="/admin/blogs">Blogs</Link></li>
      <li><Link to="/admin/skills">Skills</Link></li>
      <li><Link to="/admin/messages">Messages</Link></li>
      <li><Link to="/admin/profile">Profile</Link></li>
    </ul>
  </div>
);

export default AdminSidebar;
