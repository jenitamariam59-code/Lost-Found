import React, { useState, useEffect, useRef } from "react";

import {
    Search,
    Filter,
    Smartphone,
    Wallet,
    FileText,
    KeyRound,
    Plus,
    Upload,
    Bell,
    ArrowRight,
    TrendingUp,
    PackageCheck,
    X
} from "lucide-react";

import { Link } from "react-router-dom";

import ItemCard from "../components/ItemCard";

import API from "../services/api";

function Dashboard() {

    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedType, setSelectedType] = useState("All");
    const [showFilters, setShowFilters] = useState(false);

    const itemsSectionRef = useRef(null);

    const user = JSON.parse(localStorage.getItem("user") || "{}");


    // FETCH ITEMS

    useEffect(() => {

        const fetchItems = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await API.get("/items");

                const fetchedItems = Array.isArray(response.data)
                    ? response.data
                    : response.data.items || [];

                setItems(fetchedItems);

            } catch (error) {

                console.error("Error fetching items:", error);

                setError("Unable to load items. Please try again.");

            } finally {

                setLoading(false);

            }

        };

        fetchItems();

    }, []);


    // CATEGORY DATA

    const categories = [

        {
            name: "Electronics",
            keywords: [
                "electronics",
                "electronic",
                "mobile",
                "phone",
                "laptop",
                "computer",
                "tablet",
                "camera",
                "charger",
                "headphones"
            ],
            icon: <Smartphone size={25} />,
            color: "purple"
        },

        {
            name: "Wallets & Bags",
            keywords: [
                "wallet",
                "wallets",
                "bag",
                "bags",
                "purse",
                "handbag",
                "backpack"
            ],
            icon: <Wallet size={25} />,
            color: "teal"
        },

        {
            name: "Documents",
            keywords: [
                "document",
                "documents",
                "id card",
                "aadhar",
                "aadhaar",
                "passport",
                "certificate",
                "license",
                "licence"
            ],
            icon: <FileText size={25} />,
            color: "pink"
        },

        {
            name: "Keys & Others",
            keywords: [
                "key",
                "keys",
                "other",
                "others",
                "accessories"
            ],
            icon: <KeyRound size={25} />,
            color: "blue"
        }

    ];


    // GET ITEM CATEGORY

    const getItemCategory = (item) => {

        const category = (item.category || "").toLowerCase().trim();

        const title = (item.title || "").toLowerCase();

        const description = (item.description || "").toLowerCase();

        const combinedText = `${category} ${title} ${description}`;

        if (categories[0].keywords.some(keyword =>
            combinedText.includes(keyword)
        )) {
            return "Electronics";
        }

        if (categories[1].keywords.some(keyword =>
            combinedText.includes(keyword)
        )) {
            return "Wallets & Bags";
        }

        if (categories[2].keywords.some(keyword =>
            combinedText.includes(keyword)
        )) {
            return "Documents";
        }

        if (categories[3].keywords.some(keyword =>
            combinedText.includes(keyword)
        )) {
            return "Keys & Others";
        }

        return "Keys & Others";

    };


    // STATISTICS

    const lostCount = items.filter(
        item => item.type?.toLowerCase() === "lost"
    ).length;

    const foundCount = items.filter(
        item => item.type?.toLowerCase() === "found"
    ).length;

    const resolvedCount = items.filter(
        item => item.status?.toLowerCase() === "resolved"
    ).length;


    // SEARCH AND FILTER

    const filteredItems = items.filter((item) => {

        const searchText = search.trim().toLowerCase();

        const title = (item.title || "").toLowerCase();

        const description = (item.description || "").toLowerCase();

        const location = (item.location || "").toLowerCase();

        const category = (item.category || "").toLowerCase();

        const type = (item.type || "").toLowerCase();


        // SEARCH FILTER

        const matchesSearch =
            title.includes(searchText) ||
            description.includes(searchText) ||
            location.includes(searchText) ||
            category.includes(searchText) ||
            type.includes(searchText);


        // CATEGORY FILTER

        const itemCategory = getItemCategory(item);

        const matchesCategory =
            selectedCategory === "" ||
            itemCategory === selectedCategory;


        // LOST / FOUND FILTER

        const matchesType =
            selectedType === "All" ||
            type === selectedType.toLowerCase();


        return matchesSearch && matchesCategory && matchesType;

    });


    // CATEGORY CLICK

    const handleCategoryClick = (categoryName) => {

        setSelectedCategory((previousCategory) => {

            return previousCategory === categoryName
                ? ""
                : categoryName;

        });

        setTimeout(() => {

            itemsSectionRef.current?.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }, 100);

    };


    // VIEW ALL

    const handleViewAll = () => {

        setSelectedCategory("");
        setSelectedType("All");
        setSearch("");

    };


    // CLEAR FILTERS

    const handleClearFilters = () => {

        setSelectedCategory("");
        setSelectedType("All");
        setSearch("");

    };


    // CATEGORY COUNTS

    const getCategoryCount = (categoryName) => {

        return items.filter(
            item => getItemCategory(item) === categoryName
        ).length;

    };


    // RECENT ITEMS

    const recentItems = filteredItems.slice(0, 5);


    return (

        <div className="dashboard">


            {/* HEADER */}

            <div className="dashboard-header">

                <div>

                    <h1>Good Morning 👋</h1>

                    <p>
                        Welcome back! Let's help reunite lost items
                        with their owners.
                    </p>

                </div>


                <div className="header-actions">

                    <button
                        className="notification-button"
                        onClick={() => alert("You are all caught up!")}
                    >

                        <Bell size={21} />

                    </button>


                    <div className="user-profile">

                        <div className="user-avatar">

                            {(user.name || "U").charAt(0).toUpperCase()}

                        </div>

                        <div>

                            <h4>{user.name || "User"}</h4>

                            <p>Community Member</p>

                        </div>

                    </div>

                </div>

            </div>



            {/* SEARCH AND FILTER */}

            <div className="search-filter-wrapper">

                <div className="search-container">

                    <Search size={21} />

                    <input

                        type="text"

                        placeholder="Search lost items, found items, locations..."

                        value={search}

                        onChange={(e) => setSearch(e.target.value)}

                    />

                    {search && (

                        <button

                            type="button"

                            onClick={() => setSearch("")}

                            style={{
                                border: "none",
                                background: "transparent",
                                cursor: "pointer"
                            }}

                        >

                            <X size={18} />

                        </button>

                    )}

                </div>


                <button

                    className={`filter-button ${showFilters ? "active-filter" : ""}`}

                    onClick={() => setShowFilters(!showFilters)}

                    type="button"

                >

                    <Filter size={19} />

                    Filter

                </button>

            </div>



            {/* FILTER PANEL */}

            {showFilters && (

                <div className="filter-panel">

                    <div className="filter-group">

                        <label>Item Type</label>

                        <select

                            value={selectedType}

                            onChange={(e) => setSelectedType(e.target.value)}

                        >

                            <option value="All">All Items</option>

                            <option value="Lost">Lost Items</option>

                            <option value="Found">Found Items</option>

                        </select>

                    </div>


                    <div className="filter-group">

                        <label>Category</label>

                        <select

                            value={selectedCategory}

                            onChange={(e) => setSelectedCategory(e.target.value)}

                        >

                            <option value="">All Categories</option>

                            {categories.map((category) => (

                                <option

                                    key={category.name}

                                    value={category.name}

                                >

                                    {category.name}

                                </option>

                            ))}

                        </select>

                    </div>


                    <button

                        className="clear-filter-button"

                        type="button"

                        onClick={handleClearFilters}

                    >

                        <X size={16} />

                        Clear Filters

                    </button>

                </div>

            )}



            {/* STATISTICS */}

            <div className="stats-section">

                <div className="stat-card">

                    <div className="stat-icon purple-icon">

                        <Search size={24} />

                    </div>

                    <div>

                        <p>Lost Items</p>

                        <h2>{lostCount}</h2>

                        <span>Items reported lost</span>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon teal-icon">

                        <PackageCheck size={24} />

                    </div>

                    <div>

                        <p>Found Items</p>

                        <h2>{foundCount}</h2>

                        <span>Items reported found</span>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon pink-icon">

                        <TrendingUp size={24} />

                    </div>

                    <div>

                        <p>Successfully Returned</p>

                        <h2>{resolvedCount}</h2>

                        <span>Items reunited with owners</span>

                    </div>

                </div>

            </div>



            {/* CATEGORIES */}

            <div className="section-heading">

                <div>

                    <h2>Categories</h2>

                    <p>Browse items by category</p>

                </div>


                <button

                    className="category-reset"

                    onClick={handleViewAll}

                    type="button"

                >

                    View All <ArrowRight size={16} />

                </button>

            </div>



            <div className="category-grid">

                {categories.map((category, index) => (

                    <div

                        className={`category-card ${category.color} ${
                            selectedCategory === category.name
                                ? "selected-category"
                                : ""
                        }`}

                        key={index}

                        role="button"

                        tabIndex={0}

                        onClick={() => handleCategoryClick(category.name)}

                        onKeyDown={(e) => {

                            if (e.key === "Enter" || e.key === " ") {

                                e.preventDefault();

                                handleCategoryClick(category.name);

                            }

                        }}

                        style={{

                            cursor: "pointer",

                            outline: selectedCategory === category.name
                                ? "3px solid #173f7a"
                                : "none",

                            transform: selectedCategory === category.name
                                ? "translateY(-3px)"
                                : "none"

                        }}

                    >

                        <div className="category-icon">

                            {category.icon}

                        </div>

                        <h3>{category.name}</h3>

                        <p>{getCategoryCount(category.name)} Items</p>

                    </div>

                ))}

            </div>



            {/* RECENT ITEMS */}

            <div

                className="section-heading"

                ref={itemsSectionRef}

            >

                <div>

                    <h2>

                        {selectedCategory
                            ? `${selectedCategory} Items`
                            : selectedType !== "All"
                                ? `${selectedType} Items`
                                : "Recent Lost & Found Items"}

                    </h2>


                    <p>

                        {search
                            ? `Search results for "${search}"`
                            : selectedCategory
                                ? `Showing items in ${selectedCategory}`
                                : selectedType !== "All"
                                    ? `Showing ${selectedType.toLowerCase()} items`
                                    : "Recently reported items in the community"}

                    </p>

                </div>


                <Link to="/lost-items">

                    View All <ArrowRight size={16} />

                </Link>

            </div>



            {/* ITEMS */}

            <div className="recent-items">

                {loading && (

                    <p>Loading items...</p>

                )}


                {error && (

                    <p style={{ color: "red" }}>

                        {error}

                    </p>

                )}


                {!loading && !error && recentItems.map((item) => (

                    <ItemCard

                        item={item}

                        key={item._id}

                    />

                ))}


                {!loading && !error && recentItems.length === 0 && (

                    <p>

                        No items found. Try changing your search or filters.

                    </p>

                )}

            </div>



            {/* QUICK REPORT */}

            <div className="quick-report">

                <div className="quick-report-content">

                    <div className="quick-report-icon">

                        <Upload size={28} />

                    </div>

                    <div>

                        <h2>Lost Something? Found Something?</h2>

                        <p>

                            Help someone find their belongings.
                            Report a lost or found item in just a few steps.

                        </p>

                    </div>

                </div>


                <Link

                    to="/report-item"

                    className="report-button"

                >

                    <Plus size={19} />

                    Report an Item

                </Link>

            </div>


        </div>

    );

}

export default Dashboard;
