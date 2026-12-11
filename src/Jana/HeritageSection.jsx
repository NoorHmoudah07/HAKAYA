
function HeritageSection({ title, content, image_url }) {
    return (
        <section className="bg-white rounded-2xl shadow-md overflow-hidden mb-8 flex flex-col md:flex-row">

            {image_url && (
                <img
                    src={image_url}
                    alt={title}
                    className="w-full md:w-1/2 h-72 object-cover"
                />
            )}

            <div className="p-8 flex-1">
                <div className="w-10 h-1 bg-[#907148] mb-4"></div>

                <h2 className="text-2xl font-bold text-[#1B3B2B] mb-4">
                    {title}
                </h2>

                <p className="text-stone-700 leading-relaxed">
                    {content}
                </p>
            </div>

        </section>
    );
}

export default HeritageSection;
