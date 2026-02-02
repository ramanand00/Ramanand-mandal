import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/AdminSidebar";

const ManageSkills = () => {
  const [skills, setSkills] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    API.get("/skills").then(res => setSkills(res.data));
  }, []);

  const add = async () => {
    const res = await API.post("/skills", { name });
    setSkills([...skills, res.data]);
  };

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="p-6">
        <input className="border p-2" placeholder="Skill name" onChange={e=>setName(e.target.value)} />
        <button onClick={add} className="bg-black text-white px-3 py-2 ml-2">Add</button>

        {skills.map(s => (
          <div key={s._id} className="mt-3 border p-2">{s.name}</div>
        ))}
      </div>
    </div>
  );
};

export default ManageSkills;
