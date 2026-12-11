import { useState, useEffect } from "react";
import StoryCard from "./StoryCard.jsx";

function OliveTreeLegacy() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOliveCards() {
      try {
        const response = await fetch("https://6b19855e024dcaf4a4c2595b.mockapi.io/duha_cards?page_id=3");
        const data = await response.json();
        setCards(data);
      } catch (error) {
        console.log("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchOliveCards();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="w-full mb-10 overflow-hidden rounded-2xl shadow-md border border-[#E5DEC9]">
          <img
            src="/images/duha/main_olive.jpg"
            alt="Olive Tree Legacy"
            className="w-full h-72 md:h-96 object-cover"
          />
        </div>

        <div className="bg-[#1B3B2B] text-[#FAF7F2] rounded-2xl p-8 mb-10 text-center shadow-md">
          <p className="text-xs uppercase tracking-widest text-[#D4C3A3] mb-2">
            Hakaya Cultural Archive
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Olive Tree Legacy
          </h1>
          <p className="text-sm md:text-base text-[#E5DEC9] max-w-2xl mx-auto">
            A timeless symbol of peace, harvest traditions, and unbreakable roots in the land.
          </p>
        </div>

        {loading ? (
          <p className="text-center text-[#1B3B2B] font-semibold">
            Loading olive tree legacy...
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

export default OliveTreeLegacy;
