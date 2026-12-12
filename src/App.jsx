import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    Outlet,
    useNavigate
} from "react-router-dom";

// Noor Pages
import Home from "./Noor/Home.jsx";
import OurStory from "./Noor/OurStory.jsx";
import ExplorePalestine from "./Noor/ExplorePalestine.jsx";

// Duha Pages
import StoriesOfTheLand from "./Duha/StoriesOfTheLand.jsx";
import SoundsOfPalestine from "./Duha/SoundsOfPalestine.jsx";
import OliveTreeLegacy from "./Duha/OliveTreeLegacy.jsx";

// Maaly Pages
import Cities from "./Maaly/Cities.jsx";
import Jerusalem from "./Maaly/Jerusalem.jsx";
import Nablus from "./Maaly/Nablus.jsx";
import Coastal from "./Maaly/Coastal.jsx";

// Jana Pages
import CraftsAndTraditions from "./Jana/CraftsAndTraditions.jsx";
import TasteOfHome from "./Jana/TasteOfHome.jsx";
import ThreadsOfIdentity from "./Jana/ThreadsOfIdentity.jsx";

const storyLinks = [
    { title: "Stories of the Land", path: "/stories-of-the-land" },
    { title: "Sounds of Palestine", path: "/sounds-of-palestine" },
    { title: "Olive Tree Legacy", path: "/olive-tree-legacy" }
];

const heritageLinks = [
    { title: "Crafts and Traditions", path: "/crafts-and-traditions" },
    { title: "Taste of Home", path: "/taste-of-home" },
    { title: "Threads of Identity", path: "/threads-of-identity" }
];

function TeamSection({ title, links }) {
    return (
        <div className="min-h-screen bg-[#FAF8F2] px-6 py-16">

            <div className="max-w-6xl mx-auto">

                <p className="text-center text-[#8C6D46] tracking-widest mb-4">
                    HAKAYA CULTURAL ARCHIVE
                </p>

                <h1 className="text-center font-serif text-4xl md:text-6xl text-[#1E3524] mb-12">
                    {title}
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {links.map(link => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => window.scrollTo(0, 0)}
                            className="bg-[#F3EDDF] border border-[#D8CBB2] rounded-2xl p-10 text-center hover:shadow-lg transition"
                        >
                            <h2 className="font-serif text-3xl text-[#1E3524] mb-6">
                                {link.title}
                            </h2>

                            <span className="text-[#8C6D46]">
                                Explore →
                            </span>
                        </Link>
                    ))}

                </div>

            </div>

        </div>
    );
}

function StoriesLayout() {

    const links = [
        { title: "Home", path: "/" },
        { title: "Explore Palestine", path: "/explore-palestine" },
        { title: "Cities", path: "/cities" },
        { title: "Stories", path: "/stories" },
        { title: "Heritage", path: "/heritage" }
    ];

    return (
        <div>

            <nav className="bg-[#1B3B2B] text-[#FAF7F2] p-4 flex flex-wrap justify-center gap-4">

                {links.map(link => (
                    <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => window.scrollTo(0, 0)}
                        className="px-4 py-2 rounded-lg bg-[#8C6D46] hover:opacity-90"
                    >
                        {link.title}
                    </Link>
                ))}

            </nav>

            <Outlet />

        </div>
    );
}

function AppRoutes() {

    const navigate = useNavigate();

    function handleNavigate(page) {

        const paths = {
            jerusalem: "/jerusalem",
            nablus: "/nablus",
            coastal: "/coastal-cities"
        };

        if (paths[page]) {
            navigate(paths[page]);
        }
    }

    return (
        <Routes>

            {/* Noor */}
            <Route path="/" element={<Home />} />

            <Route path="/our-story" element={<OurStory />} />

            <Route
                path="/explore-palestine"
                element={<ExplorePalestine />}
            />

            <Route element={<StoriesLayout />}>

                {/* Main Sections */}
                <Route
                    path="/cities"
                    element={<Cities />}
                />

                <Route
                    path="/stories"
                    element={
                        <TeamSection
                            title="Living Voices & Oral Heritage"
                            links={storyLinks}
                        />
                    }
                />

                <Route
                    path="/heritage"
                    element={
                        <TeamSection
                            title="Craft, Stone & Tatreez"
                            links={heritageLinks}
                        />
                    }
                />

                {/* Maaly */}
                <Route
                    path="/jerusalem"
                    element={<Jerusalem onNavigate={handleNavigate} />}
                />

                <Route
                    path="/nablus"
                    element={<Nablus onNavigate={handleNavigate} />}
                />

                <Route
                    path="/coastal-cities"
                    element={<Coastal onNavigate={handleNavigate} />}
                />

                {/* Duha */}
                <Route
                    path="/stories-of-the-land"
                    element={<StoriesOfTheLand />}
                />

                <Route
                    path="/sounds-of-palestine"
                    element={<SoundsOfPalestine />}
                />

                <Route
                    path="/olive-tree-legacy"
                    element={<OliveTreeLegacy />}
                />

                {/* Jana */}
                <Route
                    path="/crafts-and-traditions"
                    element={<CraftsAndTraditions />}
                />

                <Route
                    path="/taste-of-home"
                    element={<TasteOfHome />}
                />

                <Route
                    path="/threads-of-identity"
                    element={<ThreadsOfIdentity />}
                />

            </Route>

        </Routes>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppRoutes />
        </BrowserRouter>
    );
}

export default App;