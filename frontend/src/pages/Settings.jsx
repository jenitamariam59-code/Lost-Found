
import React, { useState } from "react";

import {
    UserRound,
    Mail,
    LockKeyhole,
    Bell,
    Save,
    ArrowLeft,
    ShieldCheck,
    LogOut
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

function Settings() {

    const navigate = useNavigate();

    const storedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
    );

    const [name, setName] = useState(storedUser.name || "");
    const [email, setEmail] = useState(storedUser.email || "");

    const [notifications, setNotifications] = useState(
        localStorage.getItem("notifications") !== "false"
    );

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // SAVE PROFILE SETTINGS

    const handleSave = (e) => {

        e.preventDefault();

        setMessage("");
        setError("");

        if (!name.trim() || !email.trim()) {
            setError("Please enter your name and email.");
            return;
        }

        const updatedUser = {
            ...storedUser,
            name: name.trim(),
            email: email.trim()
        };

        localStorage.setItem(
            "user",
            JSON.stringify(updatedUser)
        );

        setMessage("Profile updated successfully!");

    };

    // SAVE NOTIFICATION PREFERENCE

    const handleNotificationChange = (e) => {

        const value = e.target.checked;

        setNotifications(value);

        localStorage.setItem(
            "notifications",
            value.toString()
        );

    };

    // LOGOUT

    const handleLogout = () => {

        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            navigate("/login");

        }

    };

    return (

        <div className="settings-page">

            {/* BACK BUTTON */}

            <Link to="/dashboard" className="page-back">

                <ArrowLeft size={18} />

                Back to Dashboard

            </Link>

            {/* HEADER */}

            <div className="settings-header">

                <h1>Settings</h1>

                <p>
                    Manage your account and preferences.
                </p>

            </div>

            {/* PROFILE SETTINGS */}

            <div className="settings-card">

                <div className="settings-card-header">

                    <div className="settings-icon">
                        <UserRound size={22} />
                    </div>

                    <div>

                        <h2>Profile Information</h2>

                        <p>Update your personal details.</p>

                    </div>

                </div>

                <form onSubmit={handleSave}>

                    <div className="settings-form-group">

                        <label>Full Name</label>

                        <div className="settings-input">

                            <UserRound size={18} />

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                required
                            />

                        </div>

                    </div>

                    <div className="settings-form-group">

                        <label>Email Address</label>

                        <div className="settings-input">

                            <Mail size={18} />

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                            />

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="settings-save-btn"
                    >

                        <Save size={18} />

                        Save Changes

                    </button>

                    {message && (

                        <p className="settings-success">
                            {message}
                        </p>

                    )}

                    {error && (

                        <p style={{ color: "red" }}>
                            {error}
                        </p>

                    )}

                </form>

            </div>

            {/* NOTIFICATION SETTINGS */}

            <div className="settings-card">

                <div className="settings-card-header">

                    <div className="settings-icon">
                        <Bell size={22} />
                    </div>

                    <div>

                        <h2>Notification Preferences</h2>

                        <p>Manage your notification preferences.</p>

                    </div>

                </div>

                <div className="notification-setting">

                    <div>

                        <h4>Email Notifications</h4>

                        <p>
                            Receive updates about lost and found items.
                        </p>

                    </div>

                    <label className="toggle-switch">

                        <input
                            type="checkbox"
                            checked={notifications}
                            onChange={handleNotificationChange}
                        />

                        <span className="toggle-slider"></span>

                    </label>

                </div>

            </div>

            {/* SECURITY */}

            <div className="settings-card">

                <div className="settings-card-header">

                    <div className="settings-icon">
                        <ShieldCheck size={22} />
                    </div>

                    <div>

                        <h2>Security</h2>

                        <p>Account security information.</p>

                    </div>

                </div>

                <div className="security-info">

                    <LockKeyhole size={20} />

                    <div>

                        <h4>Password</h4>

                        <p>
                            Your password is securely managed by your account.
                        </p>

                    </div>

                </div>

                <p className="security-note">
                    Your account is protected with secure authentication.
                </p>

            </div>

            {/* LOGOUT */}

            <div className="settings-card">

                <div className="settings-card-header">

                    <div className="settings-icon">
                        <LogOut size={22} />
                    </div>

                    <div>

                        <h2>Logout</h2>

                        <p>Sign out from your account securely.</p>

                    </div>

                </div>

                <button
                    type="button"
                    className="settings-save-btn"
                    onClick={handleLogout}
                >

                    <LogOut size={18} />

                    Logout

                </button>

            </div>

        </div>

    );

}

export default Settings;