import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import DestinationCard from "../components/DestinationCard";

const popularDestinations = [
    {
        id: "santorini",
        name: "Santorini",
        country: "Greece",
        image:
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=95",
    },
    {
        id: "bali",
        name: "Bali",
        country: "Indonesia",
        image:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=95",
    },
    {
        id: "switzerland",
        name: "Swiss Alps",
        country: "Switzerland",
        image:
            "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1600&q=95",
    },
];

function Home() {
    return (
        <main className="home-page">

            {/* HERO */}
            <section className="lapland-hero">
                <div className="lapland-overlay"></div>

                <motion.div
                    className="hero-content"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15,
                            },
                        },
                    }}
                >
                    <motion.p
                        className="hero-label"
                        variants={{
                            hidden: { opacity: 0, y: 25 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.7 },
                            },
                        }}
                    >
                        WANDERLY · TRAVEL DISCOVERY
                    </motion.p>

                    <motion.h1
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.9 },
                            },
                        }}
                    >
                        Where the world
                        <br />
                        feels <span>magical.</span>
                    </motion.h1>

                    <motion.p
                        className="hero-description"
                        variants={{
                            hidden: { opacity: 0, y: 25 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.7 },
                            },
                        }}
                    >
                        Discover places that stay with you.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.7 },
                            },
                        }}
                    >
                        <motion.div
                            whileHover={{ y: -4, scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <Link to="/explore" className="hero-button">
                                Explore the World →
                            </Link>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="hero-travel-panel"
                        variants={{
                            hidden: { opacity: 0, y: 35 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.8 },
                            },
                        }}
                        whileHover={{ y: -5 }}
                    >
                        <div>
                            <span>DISCOVER</span>
                            <strong>New Places</strong>
                        </div>

                        <div className="panel-line"></div>

                        <div>
                            <span>EXPERIENCE</span>
                            <strong>Beautiful Moments</strong>
                        </div>

                        <motion.div
                            className="panel-arrow"
                            animate={{ x: [0, 5, 0] }}
                            transition={{
                                duration: 1.8,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            ↗
                        </motion.div>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero-location"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1, duration: 0.7 }}
                >
                    <span>✦</span>
                    Lapland, Finland
                </motion.div>

                <motion.div
                    className="hero-scroll"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4, duration: 0.8 }}
                >
                    SCROLL TO EXPLORE ↓
                </motion.div>
            </section>

            {/* QUOTE */}
            <motion.section
                className="travel-quote"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
            >
                <p className="section-label">THE WANDERLY JOURNEY</p>

                <h2>
                    “The best journeys
                    <br />
                    become our favorite memories.”
                </h2>
            </motion.section>

            {/* POPULAR DESTINATIONS */}
            <section className="popular-section">
                <motion.div
                    className="section-heading"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                >
                    <div>
                        <p className="section-label">EXPLORE THE WORLD</p>
                        <h2>Popular Destinations</h2>
                    </div>

                    <Link to="/explore" className="view-all">
                        View all →
                    </Link>
                </motion.div>

                <div className="destination-grid">
                    {popularDestinations.map((destination, index) => (
                        <motion.div
                            key={destination.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.15,
                            }}
                            whileHover={{
                                y: -8,
                                transition: { duration: 0.25 },
                            }}
                        >
                            <DestinationCard destination={destination} />
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <motion.section
                className="home-cta"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9 }}
            >
                <motion.div
                    className="cta-content"
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="section-label">YOUR NEXT ADVENTURE</p>

                    <h2>
                        Where will you
                        <br />
                        wander next?
                    </h2>

                    <p>Your next unforgettable journey is waiting.</p>

                    <motion.div
                        whileHover={{ y: -4, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <Link to="/explore" className="hero-button">
                            Start Exploring →
                        </Link>
                    </motion.div>
                </motion.div>
            </motion.section>

        </main>
    );
}

export default Home;