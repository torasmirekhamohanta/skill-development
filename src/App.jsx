import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Training from "./pages/Training";
import CourseDetails from "./pages/CourseDetails";
import Internship from "./pages/Internship";
import Awareness from "./pages/Awareness";
import Certification from "./pages/Certification";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/training" element={<Training />} />
        <Route path="/course-details" element={<CourseDetails />} />
        <Route path="/internship" element={<Internship />} />
        <Route path="/awareness" element={<Awareness />} />
        <Route path="/certification" element={<Certification />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;