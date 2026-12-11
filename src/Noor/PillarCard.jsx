import { Link } from "react-router-dom";

function PillarCard({
  number = "01",
  subtitleEn,
  subtitleAr,
  titleEn,
  titleAr,
  description,
  linkText,
  linkUrl = "/explore-palestine",
}) {
  return (
    <div className="bg-[#F3EFE2] border border-[#E5DEC9] rounded-xl p-8 flex flex-col justify-between hover:shadow-md transition">
      <div>
        <div className="flex justify-between items-center mb-8">
          <span className="font-serif italic text-lg text-[#6B705C]">
            {number}
          </span>
          <span className="w-8 h-8 rounded-md bg-[#E8E2D2] flex items-center justify-center text-[#1B3022] text-xs">
            ✦
          </span>
        </div>

        <p className="text-xs uppercase tracking-wider text-[#6B705C] mb-2">
          {subtitleEn} • {subtitleAr}
        </p>

        <h3 className="font-serif text-2xl text-[#1B3022]">{titleEn}</h3>
        <h4 className="text-lg text-[#3A4D39] mt-1 mb-4">{titleAr}</h4>

        <p className="text-sm text-[#4A5043] leading-relaxed mb-8">
          {description}
        </p>
      </div>

      <Link
        to={linkUrl}
        className="pt-4 border-t border-[#E5DEC9] flex justify-between items-center text-sm font-medium text-[#1B3022] hover:opacity-75 transition"
      >
        <span>{linkText}</span>
        <span>↗</span>
      </Link>
    </div>
  );
}

export default PillarCard;