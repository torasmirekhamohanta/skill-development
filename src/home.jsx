import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";

import {
  FaLaptopCode,
  FaUserTie,
  FaBullhorn,
  FaCertificate
} from "react-icons/fa";

function Home() {
  const programs = [
    {
      title: "Training",
      desc: "Hands-on training programs.",
      icon: <FaLaptopCode className="text-4xl text-blue-500 mb-4 mx-auto" />,
      link: "/training",
    },
    {
      title: "Internship",
      desc: "Gain real-world experience.",
      icon: <FaUserTie className="text-4xl text-purple-500 mb-4 mx-auto" />,
      link: "/internship",
    },
    {
      title: "Awareness Programs",
      desc: "Workshops & seminars.",
      icon: <FaBullhorn className="text-4xl text-pink-500 mb-4 mx-auto" />,
      link: "/awareness",
    },
    {
      title: "Certification Course",
      desc: "Boost your career.",
      icon: <FaCertificate className="text-4xl text-green-500 mb-4 mx-auto" />,
      link: "/certification",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">

      <Navbar />
      {/* HERO */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-16 text-center">

       {/* logo for SkillHub */}
         <img
          src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
          alt="SkillHub Logo"
          className="mx-auto mb-4"
          width="200"
          height="200"
        />


        <h1 className="text-4xl font-bold">Empower your future with SkillHub🚀</h1>
        <p className="mt-4">unlock your potential with our comprehensive skill development programs</p>
      </div>

      {/* CARDS */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow text-center hover:shadow-xl transition">

              {item.icon}

              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-gray-500 mt-2">{item.desc}</p>

              <Link
                to={item.link}
                className="inline-block mt-4 px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700"
              >
                Explore
              </Link>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Home;