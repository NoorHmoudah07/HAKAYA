function CityNavigation({ cityId, onNavigate }) {

    const cities = [
        {
            id: 'jerusalem',
            title: 'Jerusalem',
            page: 'jerusalem'
        },
        {
            id: 'nablus',
            title: 'Nablus',
            page: 'nablus'
        },
        {
            id: 'coastal-cities',
            title: 'Coastal Cities',
            page: 'coastal'
        }
    ]

    function handleNavigate(page) {
        onNavigate(page)
        window.scrollTo(0, 0)
    }

    return (
        <section className="bg-[#1E3524] text-[#FFF9ED] rounded-2xl p-8 md:p-14 text-center mt-12">

            <p className="text-[#D7BF92] text-sm tracking-widest uppercase mb-4">
                Hakaya · Stories of Place
            </p>

            <h2 className="font-serif text-3xl md:text-4xl mb-4">
                Continue Exploring Palestine
            </h2>

            <p className="text-[#F6EDD7] mb-8">
                Every city holds a story waiting to be discovered.
            </p>

            <div className="flex flex-wrap justify-center gap-4">

                {cities.map(city => (
                    <button
                        key={city.id}
                        onClick={() => handleNavigate(city.page)}
                        disabled={cityId === city.id}
                        className={`px-6 py-3 rounded-lg border border-[#D7BF92] transition-colors duration-300 ${
                            cityId === city.id
                                ? 'bg-[#F6EDD7] text-[#1E3524] cursor-default'
                                : 'hover:bg-[#F6EDD7] hover:text-[#1E3524] cursor-pointer'
                        }`}
                    >
                        {city.title}
                    </button>
                ))}

            </div>

        </section>
    )
}

export default CityNavigation