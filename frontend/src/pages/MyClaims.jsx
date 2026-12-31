import React, { useEffect, useState } from "react";

import {
    Package,
    Clock,
    CheckCircle,
    XCircle,
    RefreshCw
} from "lucide-react";

function MyClaims() {

    const [claims, setClaims] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    const fetchClaims = async () => {

        try {

            const response = await fetch(
                "http://localhost:5000/api/claims/my-claims",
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

    const getStatusIcon = (status) => {

        if (status === "Approved" || status === "Returned") {
            return <CheckCircle size={16} />;
        }

        if (status === "Rejected") {
            return <XCircle size={16} />;
        }

        return <Clock size={16} />;

    };

    if (loading) {
        return <h3>Loading claims...</h3>;
    }

    return (

        <div className="claims-page">

            <div className="claims-header">

                <div>
                    <h2>My Claims</h2>

                    <p>
                        Track the status of your claimed items.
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

                    <h3>No Claims Found</h3>

                    <p>
                        You haven't submitted any claims yet.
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
                                <Package size={30} />
                            </div>

                            <div className="claim-content">

                                <h3>
                                    {claim.item?.title || "Item"}
                                </h3>

                                <p>
                                    {claim.claimDescription}
                                </p>

                                <p className="claim-date">
                                    Submitted: {
                                        new Date(
                                            claim.createdAt
                                        ).toLocaleDateString()
                                    }
                                </p>

                                <span className={`claim-badge ${claim.status.toLowerCase()}`}>

                                    {getStatusIcon(claim.status)}

                                    {claim.status}

                                </span>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default MyClaims;