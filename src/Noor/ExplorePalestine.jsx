import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PillarCard from "./PillarCard.jsx";

function ExplorePalestine() {
  const [pillars, setPillars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(function () {
    async function fetchPillarsData() {
      try {
        setLoading(true);
        const response = await fetch(
          "https://6b1b29ca11ecea21e8b6e70b.mockapi.io/home/HAKAYA"
        );

        if (!response.ok) {
          throw new Error("HTTP error: " + response.status);
        }

        const allData = await response.json();
        const filteredPillars = allData.filter(function (item) {
          return item.type === "pillar-card";
        });

        setPillars(filteredPillars);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPillarsData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F2] flex items-center justify-center text-[#1B3022] text-xl font-serif">
        جاري تحميل الركائز...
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

  // تحديد مسار صفحة كل زميلة حسب رقم الركيزة (01 -> المدن/الأرض، 02 -> القصص، 03 -> التراث)
  function getTeamRoute(number) {
    if (number === "01") {
      return "/cities";
    }
    if (number === "02") {
      return "/stories";
    }
    return "/heritage";
  }

  return (
    <div className="min-h-screen bg-[#FAF8F2] text-[#1B3022]">
      {/* شريط التنقل العلوي */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 flex justify-between items-center text-sm font-medium">
        <Link to="/" className="hover:opacity-70 transition">
          ← الرئيسية (Home)
        </Link>
        <Link to="/our-story" className="hover:opacity-70 transition">
          قصتنا (Our Story)
        </Link>
      </div>

      {/* عنوان القائمة */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12">
        <span className="text-xs tracking-widest uppercase text-[#6B705C] font-semibold">
          ❖ EXPLORE PALESTINE • استكشف فلسطين
        </span>
        <h1 className="font-serif text-3xl md:text-5xl text-[#1B3022] mt-2">
          Three Pillars of Heritage /{" "}
          <span className="font-sans">ركائز حَكايا</span>
        </h1>
      </div>

      {/* الركائز الثلاث باستخدام مكون PillarCard وتمرير Props */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12">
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
                linkUrl={getTeamRoute(pillar.number)}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default ExplorePalestine;