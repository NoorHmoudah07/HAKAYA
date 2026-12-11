import { useState, useEffect } from "react";
import StoryCard from "./StoryCard.jsx";

function SoundsOfPalestine() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSounds() {
      try {
        const response = await fetch("https://6b19855e024dcaf4a4c2595b.mockapi.io/duha_cards?page_id=2");
        const data = await response.json();
        setCards(data);
      } catch (error) {
        console.log("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSounds();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#1B3B2B] text-[#FAF7F2] rounded-2xl p-8 md:p-12 mb-10 text-center shadow-md">
          <p className="text-xs uppercase tracking-widest text-[#D4C3A3] mb-2">
            Hakaya Cultural Archive
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Sounds of Palestine
          </h1>
          <p className="text-sm md:text-base text-[#E5DEC9] max-w-2xl mx-auto">
            Echoes of poetry, folk rhythms, visual art, and the creative voice of a new generation.
          </p>
        </div>

        {loading ? (
          <p className="text-center text-[#1B3B2B] font-semibold">
            Loading sounds...
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cards.map((card) => (
              <StoryCard
                key={card.id}
                title={card.title}
                description={card.description}
                image_url={card.image_url}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SoundsOfPalestine;
