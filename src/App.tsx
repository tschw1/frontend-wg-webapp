"use client";

import Landingpage from "./pages/landingpage";
import AppHome from "./pages/app-home";
import Dashboard from "./pages/dashboard";
import Finanzen from "./pages/finanzen";
import Sidebar from "./components/sidebar";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

function AppShell() {
    const { pathname } = useLocation();
    const showSidebar = pathname !== "/"; // Landingpage ohne Sidebar

    return (
        <div className="min-h-screen theme-fresh">
            {showSidebar && <Sidebar />}

            <main className={showSidebar ? "px-6 py-6 md:pl-32" : ""}>
                <Routes>
                    <Route path={"/"} element={<Landingpage />} />
                    <Route path={"/home"} element={<AppHome />} />
                    <Route path={"/dash"} element={<Dashboard />} />
                    <Route path={"/finanzen"} element={<Finanzen />} />
                </Routes>
            </main>
        </div>
    );
}

export default function App() {
    return (
        <Router>
            <AppShell />
        </Router>
    );
}