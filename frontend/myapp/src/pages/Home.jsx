import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaTruck, FaUndo, FaShieldAlt, FaTags } from "react-icons/fa";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import banner1 from "../assets/home/banner1.png";
import banner2 from "../assets/home/banner2.png";
import banner3 from "../assets/home/banner3.png";
import menImage from "../assets/home/men.jpg";
import womenImage from "../assets/home/women.jpg";
import kidsImage from "../assets/home/kids.jpg";

const categories = [
    ["MEN", "/men", menImage], ["WOMEN", "/women", womenImage], ["KIDS", "/kids", kidsImage],
    ["HOME & LIVING", "/home-living", "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80"],
    ["BEAUTY", "/beauty", "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80"]
];

function Home() {
    const [products, setProducts] = useState([]);
    useEffect(() => { API.get("/products", { params: { sort: "popularity", limit: 12 } }).then(r => setProducts(r.data.products || [])).catch(() => {}); }, []);
    return (
        <div className="home-page">
            <section className="hero-carousel">
                {[banner1, banner2, banner3].map((banner, i) => <div className={`hero-slide ${i === 0 ? "active" : ""}`} key={banner}><img src={banner} alt="Fashion promotion" /><div className="hero-overlay"><span>THE BIG FASHION EDIT</span><h1>Style it. Love it.<br />Live it.</h1><Link to="/products">SHOP NOW <FaArrowRight /></Link></div></div>)}
            </section>
            <section className="container section-block">
                <div className="section-heading"><div><span>SHOP BY CATEGORY</span><h2>Everything you love</h2></div><Link to="/products">VIEW ALL <FaArrowRight /></Link></div>
                <div className="category-grid">{categories.map(([name, path, image]) => <Link to={path} className="category-card" key={path}><img src={image} alt={name} /><div><h3>{name}</h3><span>EXPLORE <FaArrowRight /></span></div></Link>)}</div>
            </section>
            <section className="promo-strip"><div><span>NEW SEASON</span><h2>Fresh fits. Fresh mood.</h2><p>Discover thousands of styles curated for you.</p></div><Link to="/products">EXPLORE NOW <FaArrowRight /></Link></section>
            <section className="container section-block">
                <div className="section-heading"><div><span>TRENDING NOW</span><h2>Most loved products</h2></div><Link to="/products?sort=popularity">VIEW ALL <FaArrowRight /></Link></div>
                <div className="product-grid">{products.map(p => <ProductCard key={p._id} product={p} />)}</div>
            </section>
            <section className="container section-block">
                <div className="deal-banner"><div><span>LIMITED TIME</span><h2>Up to 70% off</h2><p>Big brands. Better prices. Today only.</p><Link to="/products?sort=discount">SHOP DEALS <FaArrowRight /></Link></div><div className="deal-circle">SALE</div></div>
            </section>
            <section className="benefits"><div><FaTruck /><strong>FREE SHIPPING</strong><span>On orders above ₹999</span></div><div><FaUndo /><strong>EASY RETURNS</strong><span>7-day hassle-free returns</span></div><div><FaShieldAlt /><strong>SECURE PAYMENTS</strong><span>100% protected checkout</span></div><div><FaTags /><strong>GENUINE PRODUCTS</strong><span>Authentic brands only</span></div></section>
        </div>
    );
}
export default Home;
