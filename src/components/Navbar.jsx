import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className="logo">
                Wanderly
            </NavLink>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/explore">Explore</NavLink>
                <NavLink to="/favorites">Favorites</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </div>

            <NavLink to="/explore" className="nav-button">
                Start Exploring
            </NavLink>
        </nav>
    );
}

export default Navbar;