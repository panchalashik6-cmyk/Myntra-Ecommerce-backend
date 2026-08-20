import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { FaStar, FaShoppingBag, FaHeart, FaRegHeart, FaTruck, FaUndo } from "react-icons/fa";
import API from "../services/api";

function ProductDetails() {
    const { id } = useParams(); const navigate = useNavigate();
    const [product, setProduct] = useState(null); const [selectedImage, setSelectedImage] = useState(""); const [size, setSize] = useState(""); const [qty, setQty] = useState(1); const [liked, setLiked] = useState(false); const [loading, setLoading] = useState(true); const [message, setMessage] = useState("");
    useEffect(() => { Promise.all([API.get(`/products/${id}`), API.get("/user/wishlist")]).then(([p, w]) => { setProduct(p.data.product); setSelectedImage(p.data.product.image); setSize(p.data.product.sizes?.[0] || ""); setLiked((w.data.products || []).some(x => x._id === id)); }).catch(() => setMessage("Product nahi mila." )).finally(() => setLoading(false)); }, [id]);
    if (loading) return <div className="loader page-loader">Loading product…</div>;
    if (!product) return <div className="container py-5"><div className="alert alert-danger">{message}</div></div>;
    const gallery = product.images?.length ? product.images : [product.image];
    const addToCart = () => { if (!size) return setMessage("Please select a size."); const cart = JSON.parse(localStorage.getItem("cart") || "[]"); const item = cart.find(x => x.productId === product._id && x.size === size); if (item) item.quantity = Math.min(product.stock, item.quantity + qty); else cart.push({ productId: product._id, name: product.name, brand: product.brand, image: product.image, price: product.price, size, quantity: qty }); localStorage.setItem("cart", JSON.stringify(cart)); window.dispatchEvent(new Event("cart-updated")); navigate("/cart"); };
    const toggleWish = async () => { try { if (liked) { await API.delete(`/user/wishlist/${id}`); setLiked(false); } else { await API.post("/user/wishlist", { productId: id }); setLiked(true); } window.dispatchEvent(new Event("wishlist-updated")); } catch { navigate("/login"); } };
    return <div className="container product-detail-page">
        <div className="breadcrumbs">Home / {product.category} / {product.name}</div>
        <div className="row g-4 g-lg-5">
            <div className="col-lg-7"><div className="gallery"><div className="thumb-list">{gallery.map((img, i) => <button key={img + i} className={selectedImage === img ? "selected" : ""} onClick={() => setSelectedImage(img)}><img src={img} alt="" /></button>)}</div><div className="main-product-image"><img src={selectedImage} alt={product.name} /></div></div></div>
            <div className="col-lg-5 detail-info"><div className="brand-line"><span>{product.brand}</span><button onClick={toggleWish}>{liked ? <FaHeart /> : <FaRegHeart />} {liked ? "WISHLISTED" : "WISHLIST"}</button></div><h1>{product.name}</h1><p className="detail-description">{product.description}</p><div className="rating-box"><b>{product.rating} <FaStar /></b><span>{product.ratingCount.toLocaleString()} Ratings & Reviews</span></div><div className="detail-price"><strong>₹{product.price}</strong><del>₹{product.oldPrice}</del><span>({product.discount}% OFF)</span></div><p className="tax-note">inclusive of all taxes</p><hr />
                <h6>SELECT SIZE <span>SIZE CHART</span></h6><div className="size-options">{(product.sizes || []).map(s => <button key={s} className={size === s ? "selected" : ""} onClick={() => setSize(s)}>{s}</button>)}</div>
                <div className="qty-row"><strong>QUANTITY</strong><button onClick={() => setQty(Math.max(1, qty - 1))}>−</button><b>{qty}</b><button onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button><small>{product.stock} left</small></div>
                {message && <div className="alert alert-warning py-2">{message}</div>}
                <button className="add-bag" onClick={addToCart}><FaShoppingBag /> ADD TO BAG</button>
                <div className="delivery-cards"><div><FaTruck /><div><b>FREE DELIVERY</b><span>On orders above ₹999</span></div></div><div><FaUndo /><div><b>7 DAY RETURNS</b><span>Easy returns on eligible items</span></div></div></div>
                <div className="detail-section"><h5>PRODUCT DETAILS</h5><p>{product.description}</p><div><b>Colours:</b> {product.colors?.join(", ") || "—"}</div><div><b>Category:</b> {product.category}</div><div><b>Availability:</b> {product.stock > 0 ? "In Stock" : "Out of Stock"}</div></div>
            </div>
        </div>
        <div className="back-products"><Link to={`/products?category=${product.category}`}>← More from this category</Link></div>
    </div>;
}
export default ProductDetails;
