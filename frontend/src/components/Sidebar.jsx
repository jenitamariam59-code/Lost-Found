import React from "react";
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Search,
    PackageCheck,
    Upload,
    FileText,
    Settings,
    LogOut,
    UserRound,
    ShieldCheck
} from "lucide-react";

import {
    Package,
    ClipboardList
} from "lucide-react";

function Sidebar() {

    return (

        <div className="sidebar">

            <div className="profile-section">

                <div className="profile-avatar">
                    <UserRound size={35} />
                </div>

                <h3>Lost & Found</h3>

                <p>Community Dashboard</p>

            </div>

            <div className="sidebar-menu">

                <NavLink to="/my-claims" className="sidebar-link">

    <Package size={20} />

    <span>My Claims</span>

</NavLink>

<NavLink to="/claim-requests" className="sidebar-link">

    <ClipboardList size={20} />

    <span>Claim Requests</span>

</NavLink>

                <NavLink to="/dashboard" className="sidebar-link">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/lost-items" className="sidebar-link">
                    <Search size={20} />
                    <span>Lost Items</span>
                </NavLink>

                <NavLink to="/found-items" className="sidebar-link">
                    <PackageCheck size={20} />
                    <span>Found Items</span>
                </NavLink>

                <NavLink to="/report-item" className="sidebar-link">
                    <Upload size={20} />
                    <span>Report Item</span>
                </NavLink>

                <NavLink to="/my-reports" className="sidebar-link">
                    <FileText size={20} />
                    <span>My Reports</span>
                </NavLink>

            </div>

            <div className="sidebar-bottom">

                <NavLink to="/settings" className="sidebar-link">
                    <Settings size={20} />
                    <span>Settings</span>
                </NavLink>

                <NavLink to="/login" className="sidebar-link">
                    <LogOut size={20} />
                    <span>Log Out</span>
                </NavLink>

            </div>

        </div>

    );

}

export default Sidebar;