import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
    const { favorites, toggleFavorite } = useFavorites();

    return (
        <main className="page">
            <section className="explore-header">
                <p className="section-label">YOUR SAVED PLACES</p>

                <h1>My Favorites</h1>

                <p>
                    Keep the destinations you want to explore later.
                </p>
            </section>

            {favorites.length === 0 ? (
                <div className="no-results">
                    <h2>No favorites yet ❤️</h2>

                    <p>
                        Go to Explore and save a destination.
                    </p>

                    <Link to="/explore" className="nav-button">
                        Explore Destinations →
                    </Link>
                </div>
            ) : (
                <motion.div
                    className="destination-grid"
                    layout
                >
                    <AnimatePresence>
                        {favorites.map((destination, index) => (
                            <motion.div
                                className="destination-card"
                                key={destination.id || destination.name}
                                layout
                                initial={{
                                    opacity: 0,
                                    y: 30,
                                    scale: 0.96,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 0.9,
                                }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.1,
                                }}
                                whileHover={{
                                    y: -7,
                                }}
                            >
                                <img
                                    src={destination.image}
                                    alt={destination.name}
                                />

                                <div className="destination-card-overlay">
                                    <div>
                                        <p>{destination.country}</p>
                                        <h3>{destination.name}</h3>
                                    </div>

                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "12px",
                                        }}
                                    >
                                        <Link
                                            to={`/destination/${destination.id ||
                                                destination.name.toLowerCase()
                                                }`}
                                        >
                                            →
                                        </Link>

                                        <motion.button
                                            type="button"
                                            onClick={() => toggleFavorite(destination)}
                                            whileHover={{ scale: 1.15 }}
                                            whileTap={{ scale: 0.85 }}
                                            style={{
                                                border: "none",
                                                background: "transparent",
                                                color: "#ff8f70",
                                                fontSize: "22px",
                                                cursor: "pointer",
                                                padding: "4px",
                                                lineHeight: 1,
                                            }}
                                            aria-label={`Remove ${destination.name} from favorites`}
                                        >
                                            ♥
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}
        </main>
    );
}

export default Favorites;