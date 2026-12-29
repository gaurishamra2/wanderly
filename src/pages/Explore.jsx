import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DestinationCard from "../components/DestinationCard";

const destinations = [
    {
        id: "santorini",
        name: "Santorini",
        country: "Greece",
        category: "Beaches",
        image:
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=95",
    },
    {
        id: "bali",
        name: "Bali",
        country: "Indonesia",
        category: "Nature",
        image:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=95",
    },
    {
        id: "switzerland",
        name: "Swiss Alps",
        country: "Switzerland",
        category: "Mountains",
        image:
            "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1600&q=95",
    },
    {
        id: "dubai",
        name: "Dubai",
        country: "UAE",
        category: "Cities",
        image:
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=95",
    },
    {
        id: "kyoto",
        name: "Kyoto",
        country: "Japan",
        category: "Culture",
        image:
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=95",
    },
    {
        id: "queenstown",
        name: "Queenstown",
        country: "New Zealand",
        category: "Adventure",
        image:
            "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1600&q=95",
    },
];

const categories = [
    "All",
    "Beaches",
    "Mountains",
    "Cities",
    "Nature",
    "Adventure",
    "Culture",
];

function Explore() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredDestinations = destinations.filter((destination) => {
        const matchesSearch =
            destination.name.toLowerCase().includes(search.toLowerCase()) ||
            destination.country.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || destination.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <main className="page explore-page">

            {/* HEADER */}
            <motion.section
                className="explore-header"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <motion.p
                    className="section-label"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    DISCOVER THE WORLD
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                >
                    Explore Destinations
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Find beautiful places, exciting experiences and your next adventure.
                </motion.p>
            </motion.section>

            {/* CONTROLS */}
            <motion.div
                className="explore-controls"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7 }}
            >
                <motion.input
                    type="text"
                    placeholder="Search destination..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    whileFocus={{
                        scale: 1.01,
                    }}
                />

                <div className="category-buttons">
                    {categories.map((item, index) => (
                        <motion.button
                            key={item}
                            className={category === item ? "active" : ""}
                            onClick={() => setCategory(item)}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.7 + index * 0.06,
                            }}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {item}
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* DESTINATIONS */}
            {filteredDestinations.length > 0 ? (
                <motion.div
                    className="destination-grid"
                    layout
                >
                    <AnimatePresence mode="popLayout">
                        {filteredDestinations.map((destination, index) => (
                            <motion.div
                                key={destination.id}
                                layout
                                initial={{
                                    opacity: 0,
                                    y: 40,
                                    scale: 0.96,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 0.94,
                                }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.08,
                                }}
                                whileHover={{
                                    y: -8,
                                    transition: {
                                        duration: 0.25,
                                    },
                                }}
                            >
                                <DestinationCard destination={destination} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            ) : (
                <motion.div
                    className="no-results"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    <h2>No destinations found</h2>
                    <p>Try another destination or category.</p>
                </motion.div>
            )}

        </main>
    );
}

export default Explore;