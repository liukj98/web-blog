import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import BlogPost from "@/pages/BlogPost";
import About from "@/pages/About";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts/:id" element={<BlogPost />} />
        <Route path="/about" element={<About />} />
        <Route path="/articles" element={<div className="min-h-screen bg-[#0a0b14] text-[#e0e0e0] flex items-center justify-center">文章列表页面 - 开发中</div>} />
      </Routes>
    </AuthContext.Provider>
  );
}
