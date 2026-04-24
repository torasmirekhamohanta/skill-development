import React from "react";

const CourseDetails = () => {
  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <div className="bg-white rounded-xl shadow flex flex-col md:flex-row overflow-hidden">

        {/* LEFT IMAGE */}
        <div className="md:w-1/2 h-64 bg-gray-300">
          {/* Add your course image */}
        </div>

        {/* RIGHT DETAILS */}
        <div className="p-6 flex-1">
          <h1 className="text-2xl font-bold mb-4">
            Web Development Course
          </h1>

          <p className="text-gray-600 mb-4">
            Full course details, modules, duration, etc.
          </p>

          <button className="bg-green-500 text-white px-6 py-2 rounded">
            Apply Now
          </button>
        </div>

      </div>
    </div>
  );
};

export default CourseDetails;