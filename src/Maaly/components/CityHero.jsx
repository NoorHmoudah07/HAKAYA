function CityHero({ title, subtitle, heroImage }) {
    return (
        <section className="relative w-full overflow-hidden rounded-2xl">

            <img
                src={heroImage}
                alt={title}
                className="w-full h-[350px] md:h-[500px] object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
            </div>

            <div className="absolute bottom-0 left-0 w-full p-8 md:p-14 text-left text-[#FFF9ED]">

                <p className="text-sm tracking-[4px] uppercase mb-3">
                    Stories of Place
                </p>

                <h1 className="font-serif text-5xl md:text-7xl font-bold mb-3">
                    {title}
                </h1>

                <p className="font-serif italic text-xl md:text-2xl">
                    {subtitle}
                </p>

            </div>

        </section>
    )
}

export default CityHero