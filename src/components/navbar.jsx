import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-8 py-4 shadow bg-white">
      <h1 className="text-xl font-bold text-blue-600">
        Skill Development 🚀
      </h1>

      <div className="space-x-6">
        <Link to="/" className="hover:text-blue-500">Home</Link>
        <Link to="/training" className="hover:text-blue-500">Training</Link>
      </div>
    </div>
  );
}