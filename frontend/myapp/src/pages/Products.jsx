import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaSlidersH, FaChevronDown } from "react-icons/fa";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

function Products() {
    const location = useLocation(); const navigate = useNavigate();
    const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
    const category = location.pathname === "/men" ? "men" : location.pathname === "/women" ? "women" : location.pathname === "/kids" ? "kids" : location.pathname === "/home-living" ? "home-living" : location.pathname === "/beauty" ? "beauty" : params.get("category") || "";
    const search = params.get("search") || "";
    const [products, setProducts] = useState([]); const [wish, setWish] = useState([]); const [loading, setLoading] = useState(true); const [sort, setSort] = useState(params.get("sort") || "newest"); const [maxPrice, setMaxPrice] = useState(10000); const [error, setError] = useState("");

    useEffect(() => { setSort(params.get("sort") || "newest"); }, [location.search]);
    useEffect(() => {
        setLoading(true); setError("");
        API.get("/products", { params: { category: category || undefined, search: search || undefined, sort, maxPrice } }).then(r => setProducts(r.data.products || [])).catch(() => setError("Products load nahi ho rahe. Backend aur MongoDB check karo.")).finally(() => setLoading(false));
        API.get("/user/wishlist").then(r => setWish((r.data.products || []).map(x => x._id))).catch(() => setWish([]));
    }, [category, search, sort, maxPrice]);

    const setSorting = value => { setSort(value); const q = new URLSearchParams(location.search); if (value === "newest") q.delete("sort"); else q.set("sort", value); navigate(`${location.pathname}${q.toString() ? `?${q}` : ""}`); };
    const title = search ? `Search results for “${search}”` : category ? category.replace("home-living", "Home & Living").replace("-", " ").toUpperCase() : "ALL PRODUCTS";

    return <div className="products-page container">
        <div className="breadcrumbs">Home / {title}</div>
        <div className="products-head"><div><h1>{title}</h1><p>{products.length} products</p></div><div className="sort-select"><span>SORT BY</span><select value={sort} onChange={e => setSorting(e.target.value)}><option value="newest">What's New</option><option value="popularity">Popularity</option><option value="rating">Customer Rating</option><option value="discount">Better Discount</option><option value="price_asc">Price: Low to High</option><option value="price_desc">Price: High to Low</option></select><FaChevronDown /></div></div>
        <div className="filter-row"><span><FaSlidersH /> FILTERS</span><div className="price-filter"><label>MAX PRICE ₹{maxPrice.toLocaleString()}</label><input type="range" min="299" max="10000" step="100" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} /></div></div>
        {loading && <div className="loader">Loading styles…</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !error && !products.length && <div className="empty-state"><h2>No products found</h2><p>Try another search or remove some filters.</p></div>}
        <div className="product-grid">{products.map(product => <ProductCard key={product._id} product={product} wishlistIds={wish} />)}</div>
    </div>;
}
export default Products;
