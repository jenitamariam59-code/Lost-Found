import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
    ArrowLeft,
    MapPin,
    CalendarDays,
    HandHelping,
    Send
} from "lucide-react";

import API from "../services/api";

function ItemDetails() {

    const { id } = useParams();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showClaimForm, setShowClaimForm] = useState(false);
    const [claimDescription, setClaimDescription] = useState("");
    const [claimMessage, setClaimMessage] = useState("");
    const [claimLoading, setClaimLoading] = useState(false);

    // FETCH ITEM DETAILS

    useEffect(() => {

        const fetchItem = async () => {

            try {
                const response = await API.get(`/items/${id}`);

                setItem(response.data);

            } catch (err) {
                setError("Unable to load item details.");
            } finally {
                setLoading(false);
            }

        };

        fetchItem();

    }, [id]);

    // SUBMIT CLAIM

    const handleClaim = async (e) => {

        e.preventDefault();

        setClaimMessage("");

        if (!claimDescription.trim()) {
            setClaimMessage("Please enter claim details.");
            return;
        }

        try {

            setClaimLoading(true);

            const token = localStorage.getItem("token");

            const response = await API.post(
                `/claims/${id}`,
                {
                    claimDescription
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setClaimMessage(response.data.message);

            setClaimDescription("");

            setShowClaimForm(false);

        } catch (err) {

            setClaimMessage(
                err.response?.data?.message ||
                "Failed to submit claim. Please try again."
            );

        } finally {

            setClaimLoading(false);

        }

    };

    // LOADING

    if (loading) {
        return <p>Loading item details...</p>;
    }

    // ERROR

    if (error) {
        return <p>{error}</p>;
    }

    // ITEM NOT FOUND

    if (!item) {
        return <p>Item not found.</p>;
    }

    return (

        <div className="listing-page">

            <Link to="/dashboard" className="page-back">
                <ArrowLeft size={18} />
                Back to Dashboard
            </Link>

            <div className="report-container">

                <h1>{item.title}</h1>

                <span className={item.type === "Lost" ? "badge-lost" : "badge-found"}>
                    {item.type}
                </span>

                {item.image && (

                    <img
                        src={item.image}
                        alt={item.title}
                        style={{
                            width: "100%",
                            maxHeight: "350px",
                            objectFit: "cover",
                            marginTop: "20px",
                            borderRadius: "12px"
                        }}
                    />

                )}

                <h3>Description</h3>

                <p>{item.description}</p>

                <p>
                    <MapPin size={16} />
                    {item.location}
                </p>

                <p>
                    <CalendarDays size={16} />
                    {new Date(item.date).toLocaleDateString()}
                </p>

                <p>
                    <strong>Category:</strong> {item.category}
                </p>

                <p>
                    <strong>Status:</strong> {item.status}
                </p>

                <p>
                    <strong>Contact:</strong> {item.contact}
                </p>

                {/* CLAIM BUTTON */}

                {item.type === "Found" && item.status === "Active" && (

                    <div style={{ marginTop: "25px" }}>

                        <button
                            onClick={() => setShowClaimForm(!showClaimForm)}
                            className="btn-primary"
                        >

                            <HandHelping size={18} />

                            {showClaimForm
                                ? "Cancel Claim"
                                : "Claim This Item"}

                        </button>

                    </div>

                )}

                {/* CLAIM FORM */}

                {showClaimForm && (

                    <form
                        onSubmit={handleClaim}
                        style={{ marginTop: "25px" }}
                    >

                        <h3>Claim This Item</h3>

                        <p>
                            Please provide details to help verify that this item belongs to you.
                        </p>

                        <textarea
                            value={claimDescription}
                            onChange={(e) => setClaimDescription(e.target.value)}
                            placeholder="Explain why this item belongs to you. Mention identifying details..."
                            rows="5"
                            required
                            style={{
                                width: "100%",
                                padding: "12px",
                                borderRadius: "8px",
                                marginTop: "10px"
                            }}
                        />

                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={claimLoading}
                            style={{ marginTop: "15px" }}
                        >

                            <Send size={18} />

                            {claimLoading
                                ? "Submitting..."
                                : "Submit Claim"}

                        </button>

                        {claimMessage && (

                            <p style={{ marginTop: "15px" }}>
                                {claimMessage}
                            </p>

                        )}

                    </form>

                )}

                {/* CLAIM MESSAGE */}

                {!showClaimForm && claimMessage && (

                    <p style={{ marginTop: "15px" }}>
                        {claimMessage}
                    </p>

                )}

            </div>

        </div>

    );

}

export default ItemDetails;