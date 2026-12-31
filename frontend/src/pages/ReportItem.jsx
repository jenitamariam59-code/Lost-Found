import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { ArrowLeft, Upload } from "lucide-react";

function ReportItem() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        type: "Lost",
        location: "",
        date: "",
        image: "",
        contact: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Submit item report
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/items",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Item reported successfully!");

            // Navigate to Dashboard after successful report
            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to report item. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="report-page">

            <button
                className="back-btn"
                onClick={() => navigate(-1)}
            >
                <ArrowLeft size={18} /> Back
            </button>

            <div className="report-container">

                <div className="report-heading">
                    <h1>Report an Item</h1>
                    <p>
                        Help someone find their lost belongings
                        or report an item you found.
                    </p>
                </div>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Report Type</label>

                        <div className="type-options">

                            <button
                                type="button"
                                className={
                                    formData.type === "Lost"
                                        ? "type-btn active"
                                        : "type-btn"
                                }
                                onClick={() =>
                                    setFormData({
                                        ...formData,
                                        type: "Lost"
                                    })
                                }
                            >
                                Lost Item
                            </button>

                            <button
                                type="button"
                                className={
                                    formData.type === "Found"
                                        ? "type-btn active"
                                        : "type-btn"
                                }
                                onClick={() =>
                                    setFormData({
                                        ...formData,
                                        type: "Found"
                                    })
                                }
                            >
                                Found Item
                            </button>

                        </div>
                    </div>

                    <div className="form-group">
                        <label>Item Name</label>

                        <input
                            type="text"
                            name="title"
                            placeholder="Eg: Black Wallet"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Category</label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Wallet">Wallet</option>
                            <option value="Documents">Documents</option>
                            <option value="Accessories">Accessories</option>
                            <option value="Bags">Bags</option>
                            <option value="Keys">Keys</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Description</label>

                        <textarea
                            name="description"
                            placeholder="Describe the item and its identifying features..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Location</label>

                        <input
                            type="text"
                            name="location"
                            placeholder="Where was it lost or found?"
                            value={formData.location}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Date</label>

                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Image URL (Optional)</label>

                        <input
                            type="text"
                            name="image"
                            placeholder="Paste an image URL"
                            value={formData.image}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Contact Information</label>

                        <input
                            type="text"
                            name="contact"
                            placeholder="Email or phone number"
                            value={formData.contact}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="submit-btn"
                        disabled={loading}
                    >
                        {loading
                            ? "Submitting..."
                            : "Submit Report"}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default ReportItem;