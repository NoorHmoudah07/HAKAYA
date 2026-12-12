import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PillarCard from "./PillarCard.jsx";

function Home() {
  const [homeData, setHomeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(function () {
    async function fetchHomeData() {
      try {
        setLoading(true);
        const response = await fetch(
          "https://6b1b29ca11ecea21e8b6e70b.mockapi.io/home/HAKAYA"
        );

        if (!response.ok) {
          throw new Error("HTTP error: " + response.status);
        }

        const allData = await response.json();
        const filtered = allData.filter(function (item) {
          return item.page === "home";
        });

        setHomeData(filtered);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchHomeData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F2] flex items-center justify-center text-[#1B3022] text-xl font-serif">
        جاري تحميل أرشيف حَكايا...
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

  const hero = homeData.find(function (item) {
    return item.type === "hero";
  });
  const intro = homeData.find(function (item) {
    return item.type === "intro-header";
  });
  const pillars = homeData.filter(function (item) {
    return item.type === "pillar-card";
  });

  return (
    <div className="min-h-screen bg-[#FAF8F2] text-[#1B3022]">
      {/* 1. القسم العلوي الكبير (Hero Section) */}
      {hero && (
        <section
          className="relative min-h-[85vh] flex items-center bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(22, 38, 27, 0.88), rgba(22, 38, 27, 0.45)), url('/images/noor/hero-hills.jpg')`,
          }}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 w-full text-white">
            <div className="inline-block bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-md text-xs tracking-widest uppercase mb-6 text-[#E8E2D2]">
              ✦ {hero.badge}
            </div>

            <h1 className="font-serif text-4xl md:text-6xl leading-tight max-w-2xl text-[#FAF8F2]">
              {hero.titleEn}
            </h1>

            <h2 className="text-2xl md:text-4xl font-light text-[#E8E2D2] mt-4 mb-6 max-w-2xl">
              {hero.titleAr}
            </h2>

            <p className="text-[#D5CFC0] text-base md:text-lg max-w-xl leading-relaxed mb-10">
              {hero.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/explore-palestine"
                className="bg-[#FAF8F2] text-[#1B3022] px-7 py-3.5 rounded-md font-medium text-sm hover:bg-[#E8E2D2] transition flex items-center gap-2"
              >
                <span>{hero.primaryBtnText}</span>
                <span>→</span>
              </Link>

              <Link
                to="/our-story"
                className="bg-[#2C4233]/80 border border-white/20 text-[#FAF8F2] px-7 py-3.5 rounded-md font-medium text-sm hover:bg-[#2C4233] transition flex items-center gap-2"
              >
                <span>ılılı {hero.secondaryBtnText} ✦</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 2. قسم المقدمة (Why HAKAYA Exists) */}
      {intro && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-12 border-b border-[#E5DEC9]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs tracking-widest uppercase text-[#6B705C] font-semibold">
                ❖ {intro.badge}
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#1B3022] mt-2">
                {intro.titleEn} /{" "}
                <span className="font-sans">{intro.titleAr}</span>
              </h2>
              <p className="text-[#4A5043] mt-4 text-base md:text-lg leading-relaxed">
                {intro.description}
              </p>
            </div>

            <div className="text-xs tracking-widest text-[#6B705C] font-mono">
              {intro.folio}
            </div>
          </div>
        </section>
      )}

      {/* 3. البطاقات الثلاث (Three Pillars) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map(function (pillar) {
            return (
              <PillarCard
                key={pillar.id}
                number={pillar.number}
                subtitleEn={pillar.subtitleEn}
                subtitleAr={pillar.subtitleAr}
                titleEn={pillar.titleEn}
                titleAr={pillar.titleAr}
                description={pillar.description}
                linkText={pillar.linkText}
                linkUrl={pillar.linkUrl}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Home;