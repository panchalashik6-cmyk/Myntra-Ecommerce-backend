import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
function Wishlist() { const [products,setProducts]=useState([]); const [loading,setLoading]=useState(true); const load=()=>API.get("/user/wishlist").then(r=>setProducts(r.data.products||[])).catch(()=>setProducts([])).finally(()=>setLoading(false)); useEffect(()=>{load();},[]); return <div className="container wishlist-page"><div className="page-title"><div><span>YOUR FAVOURITES</span><h1>My Wishlist</h1></div><small>{products.length} items</small></div>{loading?<div className="loader">Loading wishlist…</div>:!products.length?<div className="empty-state"><div className="empty-icon">♡</div><h2>Your wishlist is empty</h2><p>Save the styles you love and find them here.</p><Link to="/products" className="primary-btn">EXPLORE PRODUCTS</Link></div>:<div className="product-grid">{products.map(p=><ProductCard key={p._id} product={p} wishlistIds={products.map(x=>x._id)}/>)}</div>}</div> }
export default Wishlist;
