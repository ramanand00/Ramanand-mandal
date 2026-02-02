import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/AdminSidebar";

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    API.get("/projects").then(res => setProjects(res.data));
  }, []);

  const add = async () => {
    const res = await API.post("/projects", { title });
    setProjects([...projects, res.data]);
  };

  const del = async (id) => {
    await API.delete(`/projects/${id}`);
    setProjects(projects.filter(p => p._id !== id));
  };

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="p-6">
        <input className="border p-2" placeholder="Project title" onChange={e=>setTitle(e.target.value)} />
        <button onClick={add} className="bg-black text-white px-3 py-2 ml-2">Add</button>

        {projects.map(p => (
          <div key={p._id} className="flex justify-between mt-4 border p-2">
            {p.title}
            <button onClick={()=>del(p._id)} className="text-red-500">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageProjects;
