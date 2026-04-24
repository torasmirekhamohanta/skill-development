import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Internship() {
  return (
    <div>
      <Navbar />
      <h1 className="text-3xl text-center mt-10">Internship Page 💼</h1>

      <div className="text-center mt-6">
        <Link to="/" className="bg-indigo-600 text-white px-4 py-2 rounded">
          Back Home
        </Link>
      </div>
    </div>
  );
}

export default Internship;