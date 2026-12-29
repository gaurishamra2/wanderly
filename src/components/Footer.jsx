import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">

                <div>
                    <h2>Wanderly</h2>
                    <p>
                        Discover. Explore. Wander.
                    </p>
                </div>

                <div className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/explore">Explore</Link>
                    <Link to="/favorites">Favorites</Link>
                    <Link to="/contact">Contact</Link>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 Wanderly. Discover your next escape.</p>
            </div>
        </footer>
    );
}

export default Footer;