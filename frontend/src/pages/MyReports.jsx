import React, { useState, useEffect } from "react";

import {
    FileText,
    Search,
    Plus,
    CheckCircle,
    Clock
} from "lucide-react";

import { Link } from "react-router-dom";

import ItemCard from "../components/ItemCard";

import API from "../services/api";

function MyReports() {

    const [items, setItems] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [updating, setUpdating] = useState("");

    // FETCH MY REPORTS

    const fetchMyReports = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await API.get("/items");

            const user = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            const userId = user._id || user.id;

            console.log("Logged User ID:", userId);
            console.log("All Items:", response.data);

            const myItems = response.data.filter(item => {

                const itemUserId =
                    typeof item.user === "object"
                        ? item.user?._id
                        : item.user;

                return itemUserId?.toString() === userId?.toString();

            });

            console.log("My Reports:", myItems);

            setItems(myItems);

        } catch (error) {

            console.error(error);

            setError("Unable to load your reports.");

        } finally {

            setLoading(false);

        }

    };

    // CALL FETCH FUNCTION WHEN PAGE LOADS

    useEffect(() => {
        fetchMyReports();
    }, []);

    // SEARCH

    const filteredItems = items.filter(item => {

        const searchText = search.toLowerCase();

        return (
            (item.title || "").toLowerCase().includes(searchText) ||
            (item.description || "").toLowerCase().includes(searchText) ||
            (item.location || "").toLowerCase().includes(searchText)
        );

    });

    // STATUS DISPLAY

    const getStatus = (item) => {

        if (item.type === "Lost") {

            if (item.status === "Resolved") {
                return "Recovered";
            }

            if (item.status === "Claimed") {
                return "Found";
            }

            return "Searching";
        }

        if (item.status === "Resolved") {
            return "Returned";
        }

        if (item.status === "Claimed") {
            return "Claimed";
        }

        return "Available";
    };

    // MARK AS RECOVERED

    const handleRecovered = async (item) => {

        const confirmUpdate = window.confirm(
            "Have you recovered this lost item?"
        );

        if (!confirmUpdate) return;

        try {

            setUpdating(item._id);

            await API.put(`/items/${item._id}`, {
                status: "Resolved"
            });

            setItems(prevItems =>
                prevItems.map(prevItem =>
                    prevItem._id === item._id
                        ? { ...prevItem, status: "Resolved" }
                        : prevItem
                )
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to update item status."
            );

        } finally {

            setUpdating("");
        }

    };

    // PAGE

    return (

        <div className="listing-page">

            <div className="listing-header">

                <div>

                    <h1>My Reports</h1>

                    <p>
                        Manage all the lost and found items
                        you have reported.
                    </p>

                </div>

                <Link
                    to="/report-item"
                    className="report-button"
                >
                    <Plus size={18} />
                    Report Item
                </Link>

            </div>

            <div className="listing-count">

                <FileText size={20} />

                <span>
                    {items.length} Total Reports
                </span>

            </div>

            <div className="listing-search">

                <Search size={20} />

                <input
                    type="text"
                    placeholder="Search your reports..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="recent-items">

                {loading && (
                    <p>Loading your reports...</p>
                )}

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                {!loading && !error && filteredItems.map(item => (

                    <div className="my-report-wrapper" key={item._id}>

                        <ItemCard item={item} />

                        <div className={`report-status status-${getStatus(item).toLowerCase()}`}>

                            {getStatus(item) === "Recovered" ||
                            getStatus(item) === "Returned" ? (
                                <CheckCircle size={18} />
                            ) : (
                                <Clock size={18} />
                            )}

                            <span>
                                Status: {getStatus(item)}
                            </span>

                        </div>

                        {item.type === "Lost" &&
                        item.status !== "Resolved" && (

                            <button
                                className="recovered-button"
                                onClick={() => handleRecovered(item)}
                                disabled={updating === item._id}
                            >

                                <CheckCircle size={18} />

                                {updating === item._id
                                    ? "Updating..."
                                    : "Mark as Recovered"}

                            </button>

                        )}

                    </div>

                ))}

                {!loading && !error && filteredItems.length === 0 && (

                    <div className="empty-reports">

                        <FileText size={45} />

                        <h3>No Reports Found</h3>

                        <p>
                            You haven't reported any items yet.
                        </p>

                        <Link
                            to="/report-item"
                            className="report-button"
                        >
                            Report Your First Item
                        </Link>

                    </div>

                )}

            </div>

        </div>

    );

}

export default MyReports;