import { Link } from "react-router-dom";
import useCityData from "./hooks/useCityData";
import "./cityStyles.css";

function CityCard({ cityId, path }) {

    const { city, loading, error } = useCityData(cityId);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    if (!city) return <p>City not found</p>;

    return (
        <div className="bg-[#F3EDDF] rounded-2xl overflow-hidden shadow-md">

            <img
                src={city.heroImage}
                alt={city.title}
                className="w-full h-64 object-cover"
            />

            <div className="p-6 text-center">

                <h2 className="text-3xl text-[#1E3524] mb-3">
                    {city.title}
                </h2>

                <p className="text-[#6E4B32] mb-6">
                    {city.subtitle}
                </p>

                <Link
                    to={path}
                    className="block bg-[#1E3524] text-[#FFF9ED] rounded-lg py-3 hover:opacity-90"
                >
                    Explore City →
                </Link>

            </div>

        </div>
    );
}

function Cities() {

    return (
        <div className="maaly-city bg-[#FFF9ED] min-h-screen px-6 py-16">

            <div className="max-w-6xl mx-auto">

                <p className="text-[#8C6D46] text-center tracking-widest mb-4">
                    HAKAYA CULTURAL ARCHIVE
                </p>

                <h1 className="text-4xl md:text-6xl text-center text-[#1E3524] mb-4">
                    Explore Palestinian Cities
                </h1>

                <p className="text-center text-[#6E4B32] mb-12">
                    Every city holds a story waiting to be discovered.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    <CityCard
                        cityId="jerusalem"
                        path="/jerusalem"
                    />

                    <CityCard
                        cityId="nablus"
                        path="/nablus"
                    />

                    <CityCard
                        cityId="coastal-cities"
                        path="/coastal-cities"
                    />

                </div>

            </div>

        </div>
    );
}

export default Cities;