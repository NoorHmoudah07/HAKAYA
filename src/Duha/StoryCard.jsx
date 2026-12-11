function StoryCard({ title, description, image_url }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-[#E5DEC9] flex flex-col">
      {image_url && (
        <img
          src={image_url}
          alt={title}
          className="w-full h-64 object-cover"
        />
      )}

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-block w-10 h-1 bg-[#8C6D46] rounded-full mb-3"></span>
          <h2 className="text-xl font-bold text-[#1B3B2B] mb-3 leading-snug">
            {title}
          </h2>
          <p className="text-stone-700 leading-relaxed text-sm">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default StoryCard;

