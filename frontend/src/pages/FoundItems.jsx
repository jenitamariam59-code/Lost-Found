import React, { useState, useEffect } from "react";

import {
    Search,
    ArrowLeft,
    Plus,
    PackageCheck,
    HandHelping,
    X
} from "lucide-react";

import { Link } from "react-router-dom";

import API from "../services/api";

import ItemCard from "../components/ItemCard";

function FoundItems() {

    const [items, setItems] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // CLAIM STATES
    const [selectedItem, setSelectedItem] = useState(null);

    const [claimDescription, setClaimDescription] = useState("");

    const [claimLoading, setClaimLoading] = useState(false);

    const [claimMessage, setClaimMessage] = useState("");

    const [claimError, setClaimError] = useState("");

    // FETCH FOUND ITEMS

    useEffect(() => {

        const fetchFoundItems = async () => {

            try {

                setLoading(true);

                const response = await API.get("/items?type=Found");

                setItems(response.data);

            } catch (err) {

                console.error(err);

                setError("Unable to load found items.");

            } finally {

                setLoading(false);

            }

        };

        fetchFoundItems();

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

    // OPEN CLAIM FORM

    const handleClaimClick = (item) => {

        setSelectedItem(item);

        setClaimDescription("");

        setClaimMessage("");

        setClaimError("");

    };

    // SUBMIT CLAIM

    const handleClaimSubmit = async (e) => {

        e.preventDefault();

        if (!claimDescription.trim()) {

            setClaimError("Please explain why this item belongs to you.");

            return;

        }

        try {

            setClaimLoading(true);

            setClaimError("");

            const response = await API.post(
                `/claims/${selectedItem._id}`,
                {
                    claimDescription: claimDescription
                }
            );

            setClaimMessage(
                response.data.message || "Claim submitted successfully!"
            );

            setClaimDescription("");

        } catch (err) {

            console.error(err);

            setClaimError(
                err.response?.data?.message ||
                "Unable to submit claim. Please try again."
            );

        } finally {

            setClaimLoading(false);

        }

    };

    return (

        <div className="listing-page">

            <div className="listing-header">

                <div>

                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={18} />
                        Back to Dashboard
                    </Link>

                    <h1>Found Items</h1>

                    <p>
                        Browse items reported found by community members.
                    </p>

                </div>

                <Link
                    to="/report-item"
                    className="report-button"
                >
                    <Plus size={18} />
                    Report Found Item
                </Link>

            </div>

            {/* SEARCH */}

            <div className="listing-search">

                <Search size={20} />

                <input
                    type="text"
                    placeholder="Search found items..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {/* ITEM COUNT */}

            <div className="listing-count">

                <PackageCheck size={20} />

                <span>
                    {filteredItems.length} Found Items
                </span>

            </div>

            {/* ITEMS */}

            <div className="recent-items">

                {loading && (
                    <p>Loading found items...</p>
                )}

                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}

                {!loading && !error && filteredItems.length > 0 && (

                    filteredItems.map((item) => (

                        <div className="found-item-wrapper" key={item._id}>

                            <ItemCard item={item} />

                            {item.status === "Active" && (

                                <button
                                    className="claim-item-button"
                                    onClick={() => handleClaimClick(item)}
                                >
                                    <HandHelping size={18} />
                                    Claim This Item
                                </button>

                            )}

                        </div>

                    ))

                )}

                {!loading && !error && filteredItems.length === 0 && (

                    <div className="empty-state">

                        <PackageCheck size={45} />

                        <h3>No Found Items</h3>

                        <p>
                            No items match your search.
                        </p>

                    </div>

                )}

            </div>

            {/* CLAIM FORM MODAL */}

            {selectedItem && (

                <div className="claim-modal-overlay">

                    <div className="claim-modal">

                        <div className="claim-modal-header">

                            <h2>Claim Found Item</h2>

                            <button
                                className="claim-close-button"
                                onClick={() => setSelectedItem(null)}
                            >
                                <X size={22} />
                            </button>

                        </div>

                        <h3>{selectedItem.title}</h3>

                        <p>
                            Location: {selectedItem.location}
                        </p>

                        <form onSubmit={handleClaimSubmit}>

                            <label>
                                Why does this item belong to you?
                            </label>

                            <textarea
                                value={claimDescription}
                                onChange={(e) =>
                                    setClaimDescription(e.target.value)
                                }
                                placeholder="Describe the item and provide details to prove ownership..."
                                rows="5"
                                required
                            />

                            {claimError && (

                                <p className="claim-error">
                                    {claimError}
                                </p>

                            )}

                            {claimMessage && (

                                <p className="claim-success">
                                    {claimMessage}
                                </p>

                            )}

                            <button
                                type="submit"
                                className="claim-submit-button"
                                disabled={claimLoading}
                            >

                                {claimLoading
                                    ? "Submitting..."
                                    : "Submit Claim"}

                            </button>

                        </form>

                    </div>

                </div>

            )}

        </div>

    );

}

export default FoundItems;