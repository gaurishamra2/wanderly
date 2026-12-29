import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
    return (
        <div className="destination-card">
            <img
                src={destination.image}
                alt={destination.name}
            />

            <div className="destination-card-overlay">
                <div>
                    <p>{destination.country}</p>
                    <h3>{destination.name}</h3>
                </div>

                <Link to={`/destination/${destination.id}`}>
                    →
                </Link>
            </div>
        </div>
    );
}

export default DestinationCard;