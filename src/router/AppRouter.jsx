import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* Auth pages */
import Welcome from "../pages/Welcome";
import Login from "../pages/Login";
import OtpVerify from "../pages/OtpVerify";
import SignupDetails from "../pages/SignupDetails";
import SetLocation from "../pages/SetLocation";
import AddChild from "../pages/AddChild";

/* App pages */
import Home from "../pages/Home";
import PostActivity from "../pages/PostActivity";
import Search from "../pages/Search";
import SearchResults from "../pages/SearchResults";
import MyChild from "../pages/MyChild";
import MyKids from "../pages/MyKids";

/* New */
import Profile from "../pages/Profile"; // create later

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ---------- Auth Flow ---------- */}
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<OtpVerify />} />
        <Route path="/signup-details" element={<SignupDetails />} />
        <Route path="/set-location" element={<SetLocation />} />
        <Route path="/add-child" element={<AddChild />} />

        {/* ---------- Main App ---------- */}
        <Route path="/home" element={<Home />} />
        <Route path="/post" element={<PostActivity />} />
        <Route path="/search" element={<Search />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/my-child" element={<MyChild />} />
        <Route path="/my-kids" element={<MyKids />} />
        <Route path="/profile" element={<Profile />} />

        {/* ---------- Logout ---------- */}
        <Route
          path="/logout"
          element={<Navigate to="/login" replace />}
        />

        {/* ---------- Fallback ---------- */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
