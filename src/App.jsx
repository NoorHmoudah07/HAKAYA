import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Noor/Home.jsx";
import OurStory from "./Noor/OurStory.jsx";
import ExplorePalestine from "./Noor/ExplorePalestine.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/explore-palestine" element={<ExplorePalestine />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;