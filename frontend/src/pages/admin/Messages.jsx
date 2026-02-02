import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminSidebar from "../../components/AdminSidebar";

const Messages = () => {
  const [msgs, setMsgs] = useState([]);

  useEffect(() => {
    API.get("/messages").then(res => setMsgs(res.data));
  }, []);

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="p-6">
        {msgs.map(m => (
          <div key={m._id} className="border p-3 mb-3">
            <h3 className="font-bold">{m.name}</h3>
            <p>{m.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Messages;
