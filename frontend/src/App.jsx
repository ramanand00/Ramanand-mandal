import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import ManageProjects from "./pages/admin/ManageProjects"
import ManageSkills from "./pages/admin/ManageSkills";
import Messages from "./pages/admin/Messages";
import Home from "./pages/public/Home";
import Projects from "./pages/public/Projects";
import Blogs from "./pages/public/Blogs";
import Contact from "./pages/public/Contact";

import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/projects" element={<ProtectedRoute><ManageProjects/></ProtectedRoute>} />
        <Route path="/admin/skills" element={<ProtectedRoute><ManageSkills/></ProtectedRoute>} />
        <Route path="/admin/messages" element={<ProtectedRoute><Messages/></ProtectedRoute>} />

        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
