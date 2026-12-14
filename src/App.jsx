import { useState } from "react";
import StoriesOfTheLand from "./Duha/StoriesOfTheLand.jsx";
import SoundsOfPalestine from "./Duha/SoundsOfPalestine.jsx";
import OliveTreeLegacy from "./Duha/OliveTreeLegacy.jsx";


import ThreadsOfIdentity from "./Jana/ThreadsOfIdentity.jsx";
import TasteOfHome from "./Jana/TasteOfHome.jsx";
import CraftsAndTraditions from "./Jana/CraftsAndTraditions.jsx";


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
    onClick={() => setActivePage("threads")}
    className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
>
    Threads of Identity
</button>

<button
    onClick={() => setActivePage("taste")}
    className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
>
    Taste of Home
</button>

<button
    onClick={() => setActivePage("crafts")}
    className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
>
    Crafts & Traditions
</button>
</nav>
      

      {activePage === "stories" && <StoriesOfTheLand />}
      {activePage === "sounds" && <SoundsOfPalestine />}
      {activePage === "olive" && <OliveTreeLegacy />}

      {activePage === "threads" && <ThreadsOfIdentity />}
      {activePage === "taste" && <TasteOfHome />}
{activePage === "crafts" && <CraftsAndTraditions />}
    </div>
  );
}

export default App;
