import React from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    useLocation,
    Navigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import LostItems from "./pages/LostItems";
import FoundItems from "./pages/FoundItems";
import ItemDetails from "./pages/ItemDetails";
import MyReports from "./pages/MyReports";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyClaims from "./pages/MyClaims";
import ClaimRequests from "./pages/ClaimRequests";

function AppLayout() {

    const location = useLocation();

    const isAuthPage =
        location.pathname === "/login" ||
        location.pathname === "/register";

    const token = localStorage.getItem("token");

    return (

        <div className="app-layout">

            {!isAuthPage && token && <Sidebar />}

            <main className={isAuthPage ? "auth-main" : "main-content"}>

                <Routes>

                    <Route path="/my-claims" element={<MyClaims />} />

                     <Route path="/claim-requests" element={<ClaimRequests />} />

                    {/* First Page - Login */}
                    <Route
                        path="/"
                        element={<Navigate to="/login" replace />}
                    />

                    {/* Login Page */}
                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    {/* Register Page */}
                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    {/* Dashboard */}
                    <Route
                        path="/dashboard"
                        element={token ? <Dashboard /> : <Navigate to="/login" />}
                    />

                    {/* Report Item */}
                    <Route
                        path="/report-item"
                        element={token ? <ReportItem /> : <Navigate to="/login" />}
                    />

                    {/* Lost Items */}
                    <Route
                        path="/lost-items"
                        element={<LostItems />}
                    />

                    {/* Found Items */}
                    <Route
                        path="/found-items"
                        element={<FoundItems />}
                    />

                    {/* Item Details */}
                    <Route
                        path="/item/:id"
                        element={<ItemDetails />}
                    />

                    {/* My Reports */}
                    <Route
                        path="/my-reports"
                        element={token ? <MyReports /> : <Navigate to="/login" />}
                    />

                    {/* Settings */}
                    <Route
                        path="/settings"
                        element={token ? <Settings /> : <Navigate to="/login" />}
                    />

                    {/* Invalid Route */}
                    <Route
                        path="*"
                        element={<Navigate to="/login" replace />}
                    />

                </Routes>

            </main>

        </div>

    );
}

function App() {

    return (

        <BrowserRouter>

            <AppLayout />

        </BrowserRouter>

    );

}

export default App;