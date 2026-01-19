"use client";
import Landingpage from "./pages/landingpage";
import AppHome from "./pages/app-home";
import Dashboard from "./pages/dashboard";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

export default function App() {
    return(
        <Router>
            <Routes>
                <Route path={"/"} element={ <Landingpage />} />
                <Route path={"/home"} element={ <AppHome /> } />
                <Route path={"/dash"} element={ <Dashboard /> } />
            </Routes>
        </Router>
    )
}