function StorySection({ section, index }) {

    return (
        <section
            id={section.id}
            className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12 py-12"
        >

            <div className={index % 2 === 0 ? "" : "md:order-2"}>

                <img
                    src={section.image}
                    alt={section.alt}
                    className="w-full h-auto rounded-2xl shadow-md"
                    loading="lazy"
                />

            </div>

            <div className="text-left">

                <p className="text-[#8C6D46] text-sm uppercase tracking-widest mb-4">
                    Chapter {index + 1}
                </p>

                <div className="w-16 h-1 bg-[#8C6D46] mb-5"></div>

                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1E3524] mb-6">
                    {section.heading}
                </h2>

                <p className="text-[#6E4B32] text-base md:text-lg leading-loose">
                    {section.text}
                </p>

            </div>

        </section>
    )
}

export default StorySection