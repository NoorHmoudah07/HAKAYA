import useCityData from '../hooks/useCityData'
import CityHero from './CityHero'
import StorySection from './StorySection'
import CityNavigation from './CityNavigation'
import TatreezDivider from './TatreezDivider'
import '../cityStyles.css'

function CityPage({ cityId, onNavigate }) {

    const { city, loading, error } = useCityData(cityId)

    if (loading) {
        return (
            <p className="text-center py-20 text-[#1E3524]">
                Loading...
            </p>
        )
    }

    if (error) {
        return (
            <p className="text-center py-20 text-red-600">
                {error}
            </p>
        )
    }

    if (!city) {
        return <p>City not found</p>
    }

    return (
        <div className="maaly-city bg-[#FFF9ED] min-h-screen p-4 md:p-8">

            <div className="max-w-7xl mx-auto">

                <CityHero
                    title={city.title}
                    subtitle={city.subtitle}
                    heroImage={city.heroImage}
                />

                <TatreezDivider />

                <div className="max-w-6xl mx-auto py-8">

                    <div className="text-center mb-12">

                        <p className="text-[#8C6D46] text-sm tracking-widest uppercase mb-3">
                            Hakaya Cultural Archive
                        </p>

                        <h2 className="font-serif text-4xl md:text-5xl text-[#1E3524] font-semibold mb-4">
                            Discover the Stories
                        </h2>

                        <p className="text-[#6E4B32] text-base md:text-lg">
                            A journey through history, heritage and memory.
                        </p>

                        <div className="w-24 h-1 bg-[#8C6D46] mx-auto mt-6"></div>

                    </div>

                    {city.sections.map((section, index) => (

                        <StorySection
                            key={section.id}
                            section={section}
                            index={index}
                        />

                    ))}

                    <TatreezDivider />

                    <CityNavigation
                        cityId={cityId}
                        onNavigate={onNavigate}
                    />

                </div>

            </div>

        </div>
    )
}

export default CityPage