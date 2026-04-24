import React from "react";
const Card = ({ title, description, link }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">   
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600 mb-4">{description}</p>
      <a href={link} className="text-blue-500 hover:underline">
        Learn More
      </a>
    </div>
  );
};

export default Card; // ✅ THIS LINE IS REQUIRED  