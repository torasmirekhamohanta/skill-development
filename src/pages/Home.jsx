import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const programs = [
    { title: "Training", path: "/training", icon: "📘" },
    { title: "Internship", path: "/internship", icon: "💼" },
    { title: "Awareness", path: "/awareness", icon: "📢" },
    { title: "Certification", path: "/certification", icon: "🎓" },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-16 w-full">
        <h1 className="text-4xl font-bold mb-4">Skill Development 🚀</h1>
        <p className="mb-6">Learn, grow and build your career ✨</p>
      </div>

      {/* PROGRAMS */}
      <div className="w-full px-10 py-10">
        <h2 className="text-2xl font-bold text-center mb-10">Our Programs</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {programs.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow text-center">

              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold mb-2">{item.title}</h3>

              <button
                onClick={() => navigate(item.path)}
                className="bg-blue-500 text-white px-4 py-2 rounded-full mt-3"
              >
                Explore
              </button>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;