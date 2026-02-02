import AdminSidebar from "../../components/AdminSidebar";

const Dashboard = () => (
  <div className="flex">
    <AdminSidebar />
    <div className="p-6">
      <h1 className="text-3xl font-bold">Welcome Admin 👋</h1>
      <p className="mt-2 text-gray-600">Manage your portfolio content</p>
    </div>
  </div>
);

export default Dashboard;
