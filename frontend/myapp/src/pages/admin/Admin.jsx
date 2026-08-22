import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  FaBoxOpen,
  FaUsers,
  FaShoppingBag,
  FaRupeeSign,
  FaPlus,
  FaTrash,
  FaEdit
} from "react-icons/fa";
import API from "../../services/api";


const emptyForm = {
  name: "",
  brand: "",
  description: "",
  category: "men",
  image: "",
  price: "",
  oldPrice: "",
  discount: "",
  rating: "4.2",
  ratingCount: "0",
  sizes: "S,M,L,XL",
  colors: "Black,White",
  stock: "20"
};


function Admin() {

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const [stats, setStats] = useState({});
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");


  const isAdmin = user?.role === "admin";

  const loadData = async () => {

    try {

      const statsResponse = await API.get("/admin/stats");

      const productsResponse = await API.get("/products", {
        params: {
          limit: 100
        }
      });

      const ordersResponse = await API.get("/admin/orders");


      setStats(statsResponse.data.stats || {});
      setProducts(productsResponse.data.products || []);
      setOrders(ordersResponse.data.orders || []);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Admin data load failed"
      );

    }
  };


  useEffect(() => {

    if (isAdmin) {
      loadData();
    }

  }, [isAdmin]);


  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();


    const productData = {

      ...form,

      price: Number(form.price),
      oldPrice: Number(form.oldPrice),
      discount: Number(form.discount),
      rating: Number(form.rating),
      ratingCount: Number(form.ratingCount),
      stock: Number(form.stock),

      sizes: form.sizes
        .split(",")
        .map(item => item.trim())
        .filter(Boolean),

      colors: form.colors
        .split(",")
        .map(item => item.trim())
        .filter(Boolean),

      images: [form.image]
    };


    try {

      if (editing) {

        await API.put(
          `/products/${editing}`,
          productData
        );

        setMessage("Product updated");

      } else {

        await API.post(
          "/products",
          productData
        );

        setMessage("Product created");
      }


      setForm(emptyForm);
      setEditing(null);

      loadData();

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Save failed"
      );

    }
  };

  const editProduct = (product) => {

    setEditing(product._id);

    setForm({

      name: product.name,
      brand: product.brand,
      description: product.description,
      category: product.category,
      image: product.image,

      price: product.price,
      oldPrice: product.oldPrice,
      discount: product.discount,

      rating: product.rating,
      ratingCount: product.ratingCount,

      sizes: (product.sizes || []).join(","),
      colors: (product.colors || []).join(","),

      stock: product.stock
    });

  };


  const cancelEdit = () => {

    setEditing(null);
    setForm(emptyForm);

  };

  const deleteProduct = async (id) => {

    const confirmDelete = window.confirm(
      "Delete product?"
    );

    if (!confirmDelete) {
      return;
    }


    try {

      await API.delete(`/products/${id}`);

      loadData();

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Delete failed"
      );

    }
  };


  const changeStatus = async (id, status) => {

    try {

      await API.patch(
        `/admin/orders/${id}/status`,
        { status }
      );

      loadData();

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Status update failed"
      );

    }
  };


  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }


  return (

    <div className="container admin-page">

      <div className="admin-head">

        <div>

          <span>CONTROL CENTRE</span>

          <h1>
            Admin Dashboard
          </h1>

        </div>

        <span className="admin-badge">
          ADMIN
        </span>

      </div>


      {message && (
        <div className="alert alert-info">
          {message}
        </div>
      )}

      <div className="stats-grid">

        <div>
          <FaUsers />

          <span>
            Users
          </span>

          <b>
            {stats.users || 0}
          </b>
        </div>


        <div>
          <FaBoxOpen />

          <span>
            Products
          </span>

          <b>
            {stats.products || 0}
          </b>
        </div>


        <div>
          <FaShoppingBag />

          <span>
            Orders
          </span>

          <b>
            {stats.orders || 0}
          </b>
        </div>


        <div>
          <FaRupeeSign />

          <span>
            Revenue
          </span>

          <b>
            ₹{(stats.revenue || 0).toLocaleString()}
          </b>
        </div>

      </div>


      {/* Add / Edit Product */}
      <div className="admin-card">

        <div className="admin-card-head">

          <h3>
            {editing
              ? "Edit product"
              : "Add product"}
          </h3>


          {editing && (
            <button onClick={cancelEdit}>
              Cancel
            </button>
          )}

        </div>


        <form
          className="admin-form"
          onSubmit={handleSubmit}
        >


          <input
            name="name"
            placeholder="Product name"
            value={form.name}
            onChange={handleChange}
            required
          />


          <input
            name="brand"
            placeholder="Brand"
            value={form.brand}
            onChange={handleChange}
            required
          />


          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >

            <option value="men">
              Men
            </option>

            <option value="women">
              Women
            </option>

            <option value="kids">
              Kids
            </option>

            <option value="home-living">
              Home & Living
            </option>

            <option value="beauty">
              Beauty
            </option>

          </select>


          <input
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
            required
          />


          <input
            name="price"
            placeholder="Price"
            type="number"
            value={form.price}
            onChange={handleChange}
            required
          />


          <input
            name="oldPrice"
            placeholder="Old price"
            type="number"
            value={form.oldPrice}
            onChange={handleChange}
            required
          />


          <input
            name="discount"
            placeholder="Discount %"
            type="number"
            value={form.discount}
            onChange={handleChange}
          />


          <input
            name="stock"
            placeholder="Stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
          />


          <input
            name="sizes"
            placeholder="Sizes: S,M,L"
            value={form.sizes}
            onChange={handleChange}
          />


          <input
            name="colors"
            placeholder="Colors: Black,White"
            value={form.colors}
            onChange={handleChange}
          />


          <textarea
            name="description"
            className="wide"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />


          <button className="primary-btn wide">

            {editing
              ? <FaEdit />
              : <FaPlus />
            }

            {editing
              ? "UPDATE PRODUCT"
              : "ADD PRODUCT"
            }

          </button>

        </form>

      </div>

      <div className="admin-card">

        <div className="admin-card-head">

          <h3>
            Products
          </h3>

          <span>
            {products.length}
          </span>

        </div>


        <div className="admin-table">

          {products.map(product => (

            <div
              className="admin-row"
              key={product._id}
            >

              <img
                src={product.image}
                alt={product.name}
              />


              <div>

                <b>
                  {product.brand}
                </b>

                <p>
                  {product.name}
                </p>

              </div>


              <span>
                ₹{product.price}
              </span>


              <span>
                {product.category}
              </span>


              <button
                onClick={() => editProduct(product)}
              >
                <FaEdit />
              </button>


              <button
                className="danger-icon"
                onClick={() =>
                  deleteProduct(product._id)
                }
              >
                <FaTrash />
              </button>

            </div>

          ))}

        </div>

      </div>

      <div className="admin-card">

        <div className="admin-card-head">

          <h3>
            Recent orders
          </h3>

          <span>
            {orders.length}
          </span>

        </div>


        {orders.slice(0, 20).map(order => (

          <div
            className="admin-order"
            key={order._id}
          >

            <div>

              <b>
                #{String(order._id)
                  .slice(-8)
                  .toUpperCase()}
              </b>

              <span>
                ₹{order.total}
              </span>

            </div>


            <select
              value={order.status}
              onChange={(e) =>
                changeStatus(
                  order._id,
                  e.target.value
                )
              }
            >

              <option>Placed</option>
              <option>Confirmed</option>
              <option>Packed</option>
              <option>Shipped</option>
              <option>Delivered</option>
              <option>Cancelled</option>

            </select>

          </div>

        ))}

      </div>

    </div>
  );
}


export default Admin;