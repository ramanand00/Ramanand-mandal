import { useState } from "react";
import API from "../../api/axios";
import Navbar from "../../components/Navbar";

const Contact = () => {
  const [data, setData] = useState({ name: "", email: "", message: "" });

  const submit = async () => {
    await API.post("/messages", data);
    alert("Message sent!");
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-md mx-auto space-y-3">
        <input className="border p-2 w-full" placeholder="Name" onChange={e=>setData({...data,name:e.target.value})}/>
        <input className="border p-2 w-full" placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
        <textarea className="border p-2 w-full" placeholder="Message" onChange={e=>setData({...data,message:e.target.value})}/>
        <button onClick={submit} className="bg-black text-white px-4 py-2">Send</button>
      </div>
    </>
  );
};

export default Contact;
