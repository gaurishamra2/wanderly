import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useFavorites } from "../context/FavoritesContext";

const destinations = [
    {
        id: "santorini",
        name: "Santorini",
        country: "Greece",
        category: "Beaches",
        lat: 36.3932,
        lon: 25.4615,
        image:
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=95",
        description:
            "Santorini is famous for its white buildings, blue domes, stunning sunsets and beautiful beaches.",
        highlights: ["Iconic sunsets", "Blue-domed villages", "Aegean beaches"],
    },
    {
        id: "bali",
        name: "Bali",
        country: "Indonesia",
        category: "Nature",
        lat: -8.4095,
        lon: 115.1889,
        image:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=95",
        description:
            "Bali is known for tropical beaches, green landscapes, beautiful temples and relaxing island experiences.",
        highlights: ["Tropical beaches", "Green landscapes", "Ancient temples"],
    },
    {
        id: "switzerland",
        name: "Swiss Alps",
        country: "Switzerland",
        category: "Mountains",
        lat: 46.8182,
        lon: 8.2275,
        image:
            "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1600&q=95",
        description:
            "The Swiss Alps offer breathtaking mountains, snowy landscapes, peaceful lakes and beautiful villages.",
        highlights: ["Snowy peaks", "Alpine villages", "Peaceful lakes"],
    },
    {
        id: "dubai",
        name: "Dubai",
        country: "UAE",
        category: "Cities",
        lat: 25.2048,
        lon: 55.2708,
        image:
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=95",
        description:
            "Dubai combines modern architecture, luxury experiences, desert adventures and vibrant city life.",
        highlights: ["Modern skyline", "Desert adventures", "Luxury experiences"],
    },
    {
        id: "kyoto",
        name: "Kyoto",
        country: "Japan",
        category: "Culture",
        lat: 35.0116,
        lon: 135.7681,
        image:
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=95",
        description:
            "Kyoto is known for ancient temples, traditional streets, peaceful gardens and rich Japanese culture.",
        highlights: ["Historic temples", "Traditional streets", "Peaceful gardens"],
    },
    {
        id: "queenstown",
        name: "Queenstown",
        country: "New Zealand",
        category: "Adventure",
        lat: -45.0312,
        lon: 168.6626,
        image:
            "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1600&q=95",
        description:
            "Queenstown is surrounded by mountains and lakes and is perfect for adventure lovers.",
        highlights: ["Mountain views", "Lake adventures", "Outdoor activities"],
    },
];

function DestinationDetails() {
    const { id } = useParams();
    const { toggleFavorite, isFavorite } = useFavorites();

    const [weather, setWeather] = useState(null);
    const [loadingWeather, setLoadingWeather] = useState(true);

    const destination = destinations.find(
        (item) =>
            item.id.toLowerCase() === id?.toLowerCase() ||
            item.name.toLowerCase() === id?.toLowerCase()
    );

    useEffect(() => {
        if (!destination) return;

        setLoadingWeather(true);

        fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${destination.lat}&longitude=${destination.lon}&current=temperature_2m,wind_speed_10m`
        )
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Weather request failed");
                }
                return res.json();
            })
            .then((data) => {
                setWeather(data.current);
                setLoadingWeather(false);
            })
            .catch(() => {
                setWeather(null);
                setLoadingWeather(false);
            });
    }, [destination]);

    if (!destination) {
        return (
            <main className="page not-found-page">
                <p className="section-label">WANDERLY</p>
                <h1>Destination Not Found</h1>
                <Link to="/explore" className="hero-button">
                    ← Back to Explore
                </Link>
            </main>
        );
    }

    const saved = isFavorite(destination.id);

    return (
        <main className="destination-details-page">

            {/* HERO */}

            <section className="destination-hero">

                <img
                    src={destination.image}
                    alt={destination.name}
                />

                <div className="destination-hero-overlay"></div>

                <Link to="/explore" className="details-back">
                    ← Explore
                </Link>
                <motion.button
                    type="button"
                    className={`details-favorite ${saved ? "saved" : ""}`}
                    onClick={() => toggleFavorite(destination)}
                    whileTap={{ scale: 0.92 }}
                    style={{
                        position: "absolute",
                        top: "150px",
                        right: "5%",
                        zIndex: 99999,
                        display: "flex",
                        visibility: "visible",
                        opacity: 1,
                        padding: "12px 22px",
                        border: "1px solid rgba(255,255,255,0.5)",
                        borderRadius: "999px",
                        background: "rgba(7,21,27,0.9)",
                        color: "white",
                        fontSize: "15px",
                        fontWeight: "600",
                        cursor: "pointer",
                    }}
                >
                    {saved ? "♥ Saved" : "♡ Save"}
                </motion.button>

                <motion.div
                    className="destination-hero-content"
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="destination-category">
                        {destination.category}
                    </p>

                    <h1>{destination.name}</h1>

                    <p className="destination-country">
                        ✦ {destination.country}
                    </p>
                </motion.div>

            </section>


            {/* CONTENT */}

            <section className="destination-main">

                <div className="destination-intro">

                    <div>
                        <p className="section-label">
                            DISCOVER {destination.name.toUpperCase()}
                        </p>

                        <h2>
                            A place worth
                            <br />
                            <span>remembering.</span>
                        </h2>
                    </div>

                    <p className="destination-description">
                        {destination.description}
                    </p>

                </div>


                {/* INFO CARDS */}

                <div className="destination-info-grid">

                    <div className="destination-info-card">
                        <span>DESTINATION</span>
                        <strong>{destination.country}</strong>
                    </div>

                    <div className="destination-info-card">
                        <span>CATEGORY</span>
                        <strong>{destination.category}</strong>
                    </div>

                    <div className="destination-info-card weather-card">

                        <span>LIVE WEATHER</span>

                        {loadingWeather ? (
                            <strong>Loading...</strong>
                        ) : weather ? (
                            <strong>
                                {weather.temperature_2m}°C
                            </strong>
                        ) : (
                            <strong>Unavailable</strong>
                        )}

                    </div>

                    <div className="destination-info-card">

                        <span>WIND SPEED</span>

                        {loadingWeather ? (
                            <strong>Loading...</strong>
                        ) : weather ? (
                            <strong>
                                {weather.wind_speed_10m} km/h
                            </strong>
                        ) : (
                            <strong>—</strong>
                        )}

                    </div>

                </div>


                {/* WHY VISIT */}

                <section className="why-visit">

                    <div className="why-visit-heading">

                        <p className="section-label">
                            EXPERIENCE
                        </p>

                        <h2>
                            Why visit {destination.name}?
                        </h2>

                    </div>

                    <div className="highlight-list">

                        {destination.highlights.map((highlight, index) => (
                            <motion.div
                                className="highlight-item"
                                key={highlight}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12 }}
                            >
                                <span>0{index + 1}</span>
                                <strong>{highlight}</strong>
                                <span className="highlight-arrow">↗</span>
                            </motion.div>
                        ))}

                    </div>

                </section>


                {/* FINAL CTA */}

                <motion.section
                    className="details-cta"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <p className="section-label">
                        YOUR NEXT ADVENTURE
                    </p>

                    <h2>
                        Ready to explore
                        <br />
                        {destination.name}?
                    </h2>

                    <Link to="/contact" className="hero-button">
                        Plan Your Journey →
                    </Link>
                </motion.section>

            </section>

        </main>
    );
}

export default DestinationDetails;