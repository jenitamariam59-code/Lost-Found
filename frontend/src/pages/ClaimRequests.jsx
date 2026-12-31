import React, { useEffect, useState } from "react";

import {
    UserRound,
    Package,
    Check,
    X,
    RefreshCw
} from "lucide-react";

function ClaimRequests() {

    const [claims, setClaims] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    const fetchClaims = async () => {

        try {

            const response = await fetch(
                "http://localhost:5000/api/claims/received",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                setClaims(data);
            }

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {
        fetchClaims();
    }, []);

    const updateStatus = async (id, status) => {

        try {

            const response = await fetch(
                `http://localhost:5000/api/claims/${id}/status`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify({ status })
                }
            );

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                fetchClaims();

            } else {

                alert(data.message);

            }

        } catch (error) {

            alert("Failed to update claim");

        }

    };

    const markReturned = async (id) => {

        try {

            const response = await fetch(
                `http://localhost:5000/api/claims/${id}/return`,
                {
                    method: "PUT",

                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                fetchClaims();

            } else {

                alert(data.message);

            }

        } catch (error) {

            alert("Failed to mark item as returned");

        }

    };

    if (loading) {
        return <h3>Loading requests...</h3>;
    }

    return (

        <div className="claims-page">

            <div className="claims-header">

                <div>
                    <h2>Claim Requests</h2>

                    <p>
                        Manage requests received for your found items.
                    </p>
                </div>

                <button
                    className="refresh-btn"
                    onClick={fetchClaims}
                >
                    <RefreshCw size={18} />
                    Refresh
                </button>

            </div>

            {claims.length === 0 ? (

                <div className="claims-empty">

                    <Package size={50} />

                    <h3>No Claim Requests</h3>

                    <p>
                        No one has claimed your reported items yet.
                    </p>

                </div>

            ) : (

                <div className="claims-list">

                    {claims.map((claim) => (

                        <div
                            className="claim-card"
                            key={claim._id}
                        >

                            <div className="claim-icon">
                                <UserRound size={30} />
                            </div>

                            <div className="claim-content">

                                <h3>
                                    {claim.item?.title || "Item"}
                                </h3>

                                <p>
                                    Claimant: {claim.claimant?.name}
                                </p>

                                <p>
                                    Email: {claim.claimant?.email}
                                </p>

                                <p>
                                    {claim.claimDescription}
                                </p>

                                <span className={`claim-badge ${claim.status.toLowerCase()}`}>
                                    {claim.status}
                                </span>

                                {claim.status === "Pending" && (

                                    <div className="claim-actions">

                                        <button
                                            className="approve-btn"
                                            onClick={() =>
                                                updateStatus(
                                                    claim._id,
                                                    "Approved"
                                                )
                                            }
                                        >
                                            <Check size={17} />
                                            Approve
                                        </button>

                                        <button
                                            className="reject-btn"
                                            onClick={() =>
                                                updateStatus(
                                                    claim._id,
                                                    "Rejected"
                                                )
                                            }
                                        >
                                            <X size={17} />
                                            Reject
                                        </button>

                                    </div>

                                )}

                                {claim.status === "Approved" && (

                                    <button
                                        className="return-btn"
                                        onClick={() =>
                                            markReturned(claim._id)
                                        }
                                    >
                                        Mark as Returned
                                    </button>

                                )}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default ClaimRequests;