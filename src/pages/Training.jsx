import React from "react";
import { useNavigate } from "react-router-dom";

const Training = () => {
  const navigate = useNavigate();

  const courses = [
    { title: "Web Development", desc: "Learn HTML, CSS, React" },
    { title: "UI/UX Design", desc: "Design modern UI" },
    { title: "Data Science", desc: "Analyze data" },
  ];

  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold text-center mb-10">
        Training Programs
      </h1>

      {courses.map((course, i) => (
        <div
          key={i}
          className="bg-white rounded-xl shadow mb-6 flex flex-col md:flex-row overflow-hidden"
        >
          
          {/* LEFT IMAGE */}
          <div className="md:w-1/3 h-48 bg-gray-300">
            {/* Add your image here */}
          </div>

          {/* RIGHT DETAILS */}
          <div className="p-6 flex-1">
            <h2 className="text-xl font-bold">{course.title}</h2>
            <p className="text-gray-600 mt-2">{course.desc}</p>

            <button
              onClick={() => navigate("/course-details")}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
            >
              View Details
            </button>
          </div>

        </div>
      ))}
    </div>
  );
};

export default Training;