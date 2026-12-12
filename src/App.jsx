import { useState } from "react";
import StoriesOfTheLand from "./Duha/StoriesOfTheLand.jsx";
import SoundsOfPalestine from "./Duha/SoundsOfPalestine.jsx";
import OliveTreeLegacy from "./Duha/OliveTreeLegacy.jsx";
import Jerusalem from "./Maaly/Jerusalem.jsx";
import Nablus from "./Maaly/Nablus.jsx";
import Coastal from "./Maaly/Coastal.jsx";

function App() {
  const [activePage, setActivePage] = useState("stories");

  return (
    <div>
      <nav className="bg-[#1B3B2B] text-[#FAF7F2] p-4 flex justify-center gap-4">
        <button
          onClick={() => setActivePage("stories")}
          className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
        >
          Stories of the Land
        </button>
        <button
          onClick={() => setActivePage("sounds")}
          className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
        >
          Sounds of Palestine
        </button>
        <button
          onClick={() => setActivePage("olive")}
          className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
        >
          Olive Tree Legacy
        </button>

        <button
            onClick={() => setActivePage("jerusalem")}
            className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
        >
          Jerusalem
        </button>
        <button
            onClick={() => setActivePage("nablus")}
            className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
        >
          Nablus
        </button>

        <button
            onClick={() => setActivePage("coastal")}
            className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
        >
          Coastal Cities
        </button>
      </nav>

      {activePage === "stories" && <StoriesOfTheLand />}
      {activePage === "sounds" && <SoundsOfPalestine />}
      {activePage === "olive" && <OliveTreeLegacy />}
      {activePage === "jerusalem" &&
          <Jerusalem onNavigate={setActivePage} />
      }

      {activePage === "nablus" &&
          <Nablus onNavigate={setActivePage} />
      }

      {activePage === "coastal" &&
          <Coastal onNavigate={setActivePage} />
      }
    </div>

  );
}

export default App;
