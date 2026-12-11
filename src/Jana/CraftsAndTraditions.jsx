
import useData from "./useData.js";
import HeritageSection from "./HeritageSection.jsx";

function CraftsAndTraditions() {
    const { page, loading } = useData(3);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!page) {
        return <p>Data not found.</p>;
    }

    return (
        <div className="min-h-screen bg-[#FAF7F2] py-12 px-6">
            <div className="max-w-6xl mx-auto">

                <div className="bg-[#1B3B2B] text-[#FAF7F2] rounded-2xl p-8 md:p-12 mb-10 text-center shadow-md">

                    <p className="text-xs uppercase tracking-widest text-[#D4C3A3] mb-2">
                        Hakaya Cultural Archive
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold">
                        {page.title}
                    </h1>

                </div>

                <HeritageSection
                    title={page.sections[0].title}
                    content={page.sections[0].content}
                    image_url="/images/jana/crafts.jpg"
                />

                <HeritageSection
                    title={page.sections[1].title}
                    content={page.sections[1].content}
                    image_url="/images/jana/dabke.jpg"
                />

                <HeritageSection
                    title={page.sections[2].title}
                    content={page.sections[2].content}
                    image_url="/images/jana/traditional-wood-carving.jpg"
                />

            </div>
        </div>
    );
}

export default CraftsAndTraditions;
