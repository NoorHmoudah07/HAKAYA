import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function OurStory() {
  const [intro, setIntro] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(function () {
    async function fetchStoryData() {
      try {
        setLoading(true);
        const response = await fetch(
          "https://6b1b29ca11ecea21e8b6e70b.mockapi.io/home/HAKAYA"
        );

        if (!response.ok) {
          throw new Error("HTTP error: " + response.status);
        }

        const allData = await response.json();
        const introItem = allData.find(function (item) {
          return item.type === "intro-header";
        });

        setIntro(introItem);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchStoryData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F2] flex items-center justify-center text-[#1B3022] text-xl font-serif">
        جاري تحميل قصة حَكايا...
      </div>
    );
  }

  if (error !== null) {
    return (
      <div className="min-h-screen bg-[#FAF8F2] flex items-center justify-center text-red-700">
        حدث خطأ أثناء تحميل البيانات: {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cover text-[#FAF8F2]"
    style={{backgroundImage: `linear-gradient(to bottom, rgba(22, 38, 27, 0.72), rgba(22, 38, 27, 0.84)), url('/images/noor/ourstory.jpg')`,
    }}
    >
      {/* شريط التنقل العلوي */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 flex justify-between items-center text-sm font-medium">
        <Link to="/" className="hover:opacity-70 transition">
          ← العودة للرئيسية (Home)
        </Link>
        <Link to="/explore-palestine" className="hover:opacity-70 transition">
          استكشف فلسطين (Explore Palestine) →
        </Link>
      </div>

      {/* قسم المقدمة (Why HAKAYA Exists) */}
      {intro && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-12 border-b border-[#EDE5D0]/25">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs tracking-widest uppercase text-[#E6DAC0] font-semibold">
                ❖ {intro.badge}
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#FAF8F2] mt-2">
                {intro.titleEn} /{" "}
                <span className="font-sans">{intro.titleAr}</span>
              </h2>
              <p className="text-[#FAF8F2] mt-4 text-base md:text-lg leading-relaxed">
                {intro.description}
              </p>
            </div>

            <div className="text-xs tracking-widest text-[#E6DAC0] font-mono">
              {intro.folio}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default OurStory;