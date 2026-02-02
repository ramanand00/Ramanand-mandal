import { useEffect, useState } from "react";
import API from "../../api/axios";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    API.get("/projects").then(res => setProjects(res.data));
  }, []);

  return (
    <div className="p-6">
      {projects.map(p => (
        <div key={p._id} className="border p-4 mb-4">
          <h2 className="font-bold">{p.title}</h2>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Projects;
