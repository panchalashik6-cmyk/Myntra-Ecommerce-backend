import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaSearch, FaUser, FaHeart, FaShoppingBag, FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import API from "../../services/api";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [wishCount, setWishCount] = useState(0);
    const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"));

    const refreshCounts = async () => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartCount(cart.reduce((n, x) => n + Number(x.quantity || 0), 0));
        try {
            const { data } = await API.get("/user/wishlist");
            setWishCount(data.count || 0);
        } catch { setWishCount(0); }
    };

    useEffect(() => { setOpen(false); setUser(JSON.parse(localStorage.getItem("user") || "null")); refreshCounts(); }, [location.pathname]);
    useEffect(() => { const fn = () => refreshCounts(); window.addEventListener("cart-updated", fn); window.addEventListener("wishlist-updated", fn); return () => { window.removeEventListener("cart-updated", fn); window.removeEventListener("wishlist-updated", fn); }; }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        const value = search.trim();
        if (value) navigate(`/products?search=${encodeURIComponent(value)}`);
    };

    const logout = () => {
        localStorage.removeItem("token"); localStorage.removeItem("user"); localStorage.removeItem("isLogin");
        navigate("/login");
    };

    return (
        <header className="myntra-header">
            <div className="top-strip">BIG FASHION FESTIVAL · FREE SHIPPING ON ORDERS ABOVE ₹999 · EASY 7-DAY RETURNS</div>
            <nav className="main-nav">
                <div className="nav-inner container-fluid">
                    <button className="mobile-menu" onClick={() => setOpen(!open)}>{open ? <FaTimes /> : <FaBars />}</button>
                    <Link to="/" className="myntra-logo">MYNTRA</Link>
                    <div className={`nav-links ${open ? "show" : ""}`}>
                        <Link className={location.pathname === "/men" ? "active" : ""} to="/men">MEN</Link>
                        <Link className={location.pathname === "/women" ? "active" : ""} to="/women">WOMEN</Link>
                        <Link className={location.pathname === "/kids" ? "active" : ""} to="/kids">KIDS</Link>
                        <Link className={location.pathname === "/home-living" ? "active" : ""} to="/home-living">HOME & LIVING</Link>
                        <Link className={location.pathname === "/beauty" ? "active" : ""} to="/beauty">BEAUTY</Link>
                    </div>
                    <form className="search-box" onSubmit={handleSearch}>
                        <FaSearch />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for products, brands and more" />
                    </form>
                    <div className="nav-actions">
                        <button onClick={() => navigate("/profile")}><FaUser /><span>Profile</span></button>
                        <button onClick={() => navigate("/wishlist")}><span className="icon-wrap"><FaHeart />{wishCount > 0 && <b>{wishCount}</b>}</span><span>Wishlist</span></button>
                        <button onClick={() => navigate("/cart")}><span className="icon-wrap"><FaShoppingBag />{cartCount > 0 && <b>{cartCount}</b>}</span><span>Bag</span></button>
                    </div>
                    {user?.role === "admin" && <button className="admin-mini" onClick={() => navigate("/admin")}>ADMIN</button>}
                    <button className="logout-mini" onClick={logout}>Logout</button>
                </div>
            </nav>
        </header>
    );
}
export default Navbar;
