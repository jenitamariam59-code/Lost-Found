import React, { useState, useEffect } from "react";

import {
    Search,
    ArrowLeft,
    Plus,
    PackageSearch
} from "lucide-react";

import { Link } from "react-router-dom";

import API from "../services/api";

import ItemCard from "../components/ItemCard";

function LostItems() {

    const [items, setItems] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // FETCH LOST ITEMS

    useEffect(() => {

        const fetchLostItems = async () => {

            try {

                setLoading(true);

                const response = await API.get("/items?type=Lost");

                setItems(response.data);

            } catch (err) {

                console.error(err);

                setError("Unable to load lost items.");

            } finally {

                setLoading(false);

            }

        };

        fetchLostItems();

    }, []);

    // SEARCH FILTER

    const filteredItems = items.filter((item) => {

        const searchText = search.toLowerCase();

        return (
            (item.title || "").toLowerCase().includes(searchText) ||
            (item.description || "").toLowerCase().includes(searchText) ||
            (item.location || "").toLowerCase().includes(searchText) ||
            (item.category || "").toLowerCase().includes(searchText)
        );

    });

    return (

        <div className="listing-page">

            <div className="listing-header">

                <div>

                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={18} />
                        Back to Dashboard
                    </Link>

                    <h1>Lost Items</h1>

                    <p>
                        Browse items reported lost by community members.
                    </p>

                </div>

                <Link
                    to="/report-item"
                    className="report-button"
                >
                    <Plus size={18} />
                    Report Lost Item
                </Link>

            </div>

            {/* SEARCH */}

            <div className="listing-search">

                <Search size={20} />

                <input
                    type="text"
                    placeholder="Search lost items..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {/* ITEM COUNT */}

            <div className="listing-count">

                <PackageSearch size={20} />

                <span>
                    {filteredItems.length} Lost Items
                </span>

            </div>

            {/* ITEMS */}

            <div className="recent-items">

                {loading && (
                    <p>Loading lost items...</p>
                )}

                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}

                {!loading && !error && filteredItems.length > 0 && (

                    filteredItems.map((item) => (

                        <ItemCard
                            item={item}
                            key={item._id}
                        />

                    ))

                )}

                {!loading && !error && filteredItems.length === 0 && (

                    <div className="empty-state">

                        <PackageSearch size={45} />

                        <h3>No Lost Items Found</h3>

                        <p>
                            No items match your search.
                        </p>

                    </div>

                )}

            </div>

        </div>

    );

}

export default LostItems;