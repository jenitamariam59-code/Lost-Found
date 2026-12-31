import React from "react";

import {
    MapPin,
    CalendarDays,
    ArrowUpRight
} from "lucide-react";

function ItemCard({ item }) {

    return (

        <div className="item-card">

            <div className="item-image">

                {item.image ? (

                    <img
                        src={item.image}
                        alt={item.title}
                    />

                ) : (

                    <div className="placeholder-image">
                        <PackageIcon />
                    </div>

                )}

            </div>

            <div className="item-details">

                <div className="item-title-row">

                    <h3>{item.title}</h3>

                    <span
                        className={
                            item.type === "Lost"
                                ? "badge-lost"
                                : "badge-found"
                        }
                    >
                        {item.type}
                    </span>

                </div>

                <p className="item-description">
                    {item.description}
                </p>

                <div className="item-meta">

                    <span>
                        <MapPin size={15} />
                        {item.location}
                    </span>

                    <span>
                        <CalendarDays size={15} />
                        {new Date(item.date).toLocaleDateString()}
                    </span>

                </div>

            </div>

            <button className="view-button">

                <ArrowUpRight size={18} />

            </button>

        </div>

    );

}

function PackageIcon() {
    return (
        <div className="package-icon">
            <span>📦</span>
        </div>
    );
}

export default ItemCard;