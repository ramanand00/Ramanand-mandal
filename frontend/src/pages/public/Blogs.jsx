import { useEffect, useState } from "react";
import API from "../../api/axios";
import Navbar from "../../components/Navbar";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    API.get("/blogs").then(res => setBlogs(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6 grid md:grid-cols-2 gap-6">
        {blogs.map(b => (
          <div key={b._id} className="border p-4 rounded shadow">
            <h2 className="font-bold text-xl">{b.title}</h2>
            <p className="text-gray-600 mt-2">{b.content.slice(0, 120)}...</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Blogs;
