import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { QRCodeSVG } from "qrcode.react";

function Checkout() {
    const navigate = useNavigate();

    const [cart, setCart] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: ""
    });

    const [paymentMethod, setPaymentMethod] = useState("COD");
    const [paymentDone, setPaymentDone] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

  

    useEffect(() => {
        const savedCart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        setCart(savedCart);

        if (savedCart.length === 0) {
            navigate("/cart");
        }
    }, [navigate]);



    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");
    };



    const handlePaymentChange = (method) => {
        setPaymentMethod(method);
        setError("");

        if (method === "COD") {
            setPaymentDone(false);
        }
    };

   


    const subtotal = cart.reduce(
        (total, item) =>
            total +
            Number(item.price || 0) *
                Number(item.quantity || 1),
        0
    );

    const shipping = subtotal > 0 ? 50 : 0;

    const total = subtotal + shipping;

   

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        setError("");

        

        if (
            !formData.name.trim() ||
            !formData.phone.trim() ||
            !formData.address.trim() ||
            !formData.city.trim() ||
            !formData.state.trim() ||
            !formData.pincode.trim()
        ) {
            setError("Please fill all address details.");
            return;
        }

    

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            setError("Please enter valid 10 digit phone number.");
            return;
        }

      
        if (!/^[0-9]{6}$/.test(formData.pincode)) {
            setError("Please enter valid 6 digit pincode.");
            return;
        }

     
        if (paymentMethod === "UPI" && !paymentDone) {
            setError(
                "Please complete UPI payment and click I HAVE PAID."
            );
            return;
        }

        try {
            setLoading(true);

           
            const items = cart.map((item) => ({
                productId: item.productId,
                name: item.name,
                brand: item.brand,
                image: item.image,
                price: Number(item.price),
                size: item.size,
                quantity: Number(item.quantity)
            }));

           
            const orderData = {
                items,

                shippingAddress: {
                    name: formData.name.trim(),
                    phone: formData.phone.trim(),
                    address: formData.address.trim(),
                    city: formData.city.trim(),
                    state: formData.state.trim(),
                    pincode: formData.pincode.trim()
                },

                subtotal,
                shipping,
                total,

                paymentMethod
            };

            console.log("ORDER DATA:", orderData);

          
            const response = await API.post(
                "/orders",
                orderData
            );

            console.log("ORDER RESPONSE:", response.data);

            if (response.data.success) {
                localStorage.removeItem("cart");

                localStorage.setItem(
                    "lastOrder",
                    JSON.stringify(response.data.order)
                );

                navigate("/success");
            } else {
                setError(
                    response.data.message ||
                    "Order place nahi ho raha."
                );
            }

        } catch (error) {
            console.error("PLACE ORDER ERROR:", error);

            setError(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Order place nahi ho raha."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid container-lg py-4 py-md-5">

           

            <h2 className="fw-bold mb-4">
                CHECKOUT
            </h2>

            <div className="row g-4">

           

                <div className="col-12 col-lg-7">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body p-3 p-md-4">

                            <h5 className="fw-bold mb-4">
                                DELIVERY ADDRESS
                            </h5>


                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handlePlaceOrder}>


                                <div className="mb-3">

                                    <label className="form-label">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />

                                </div>


                                <div className="mb-3">

                                    <label className="form-label">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        maxLength="10"
                                        className="form-control"
                                        placeholder="Enter 10 digit mobile number"
                                        value={formData.phone}
                                        onChange={(e) => {
                                            const value =
                                                e.target.value.replace(
                                                    /\D/g,
                                                    ""
                                                );

                                            setFormData((prev) => ({
                                                ...prev,
                                                phone: value
                                            }));
                                        }}
                                    />

                                </div>


                                <div className="mb-3">

                                    <label className="form-label">
                                        Address
                                    </label>

                                    <textarea
                                        name="address"
                                        rows="3"
                                        className="form-control"
                                        placeholder="House no, street, area"
                                        value={formData.address}
                                        onChange={handleChange}
                                    />

                                </div>


                                <div className="row">

                                    <div className="col-12 col-md-6 mb-3">

                                        <label className="form-label">
                                            City
                                        </label>

                                        <input
                                            type="text"
                                            name="city"
                                            className="form-control"
                                            placeholder="City"
                                            value={formData.city}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="col-12 col-md-6 mb-3">

                                        <label className="form-label">
                                            State
                                        </label>

                                        <input
                                            type="text"
                                            name="state"
                                            className="form-control"
                                            placeholder="State"
                                            value={formData.state}
                                            onChange={handleChange}
                                        />

                                    </div>

                                </div>

                            

                                <div className="mb-4">

                                    <label className="form-label">
                                        Pincode
                                    </label>

                                    <input
                                        type="text"
                                        name="pincode"
                                        maxLength="6"
                                        className="form-control"
                                        placeholder="6 digit pincode"
                                        value={formData.pincode}
                                        onChange={(e) => {
                                            const value =
                                                e.target.value.replace(
                                                    /\D/g,
                                                    ""
                                                );

                                            setFormData((prev) => ({
                                                ...prev,
                                                pincode: value
                                            }));
                                        }}
                                    />

                                </div>

                        
                                <h5 className="fw-bold mb-3">
                                    PAYMENT METHOD
                                </h5>


                                <div className="border rounded p-3 mb-3">

                                    <div className="form-check">

                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="paymentMethod"
                                            checked={
                                                paymentMethod === "COD"
                                            }
                                            onChange={() =>
                                                handlePaymentChange(
                                                    "COD"
                                                )
                                            }
                                        />

                                        <label className="form-check-label fw-semibold">
                                            💵 Cash on Delivery
                                        </label>

                                    </div>

                                    <small className="text-muted ms-4">
                                        Pay when your order is delivered.
                                    </small>

                                </div>

                                {/* UPI */}

                                <div className="border rounded p-3 mb-3">

                                    <div className="form-check">

                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="paymentMethod"
                                            checked={
                                                paymentMethod === "UPI"
                                            }
                                            onChange={() =>
                                                handlePaymentChange(
                                                    "UPI"
                                                )
                                            }
                                        />

                                        <label className="form-check-label fw-semibold">
                                            📱 Online Payment (UPI)
                                        </label>

                                    </div>

                                    <small className="text-muted ms-4">
                                        Pay using Google Pay, PhonePe,
                                        Paytm or any UPI app.
                                    </small>

                                </div>

                              

                               <div className="border rounded p-3 p-md-4 mb-4 text-center bg-light">

    <h5 className="fw-bold">
        Scan & Pay
    </h5>

    <p className="text-muted small">
        Scan this QR code using any UPI app.
    </p>

    <div className="bg-white d-inline-block p-3 rounded">
        <QRCodeSVG
            value={`upi://pay?pa=panchalashik6@oksbi&pn=Ashik%20Panchal&am=${total}&cu=INR`}
            size={260}
            level="H"
        />
    </div>

    <div className="border rounded bg-white p-3 mt-3 mb-3">

        <div className="small">
            <strong>UPI ID:</strong>{" "}
            panchalashik6@oksbi
        </div>

        <div className="mt-2">
            <strong>
                Amount: ₹{total}
            </strong>
        </div>

    </div>

    {!paymentDone ? (

        <button
            type="button"
            className="btn btn-success w-100"
            onClick={() => setPaymentDone(true)}
        >
            ✓ I HAVE PAID
        </button>

    ) : (

        <div className="alert alert-success mb-0">
            ✓ Payment marked as completed.
        </div>

    )}

</div>
                               
                                <button
                                    type="submit"
                                    className="btn btn-danger btn-lg w-100"
                                    disabled={loading}
                                >

                                    {loading
                                        ? "PLACING ORDER..."
                                        : `PLACE ORDER • ₹${total}`}

                                </button>

                            </form>

                        </div>

                    </div>

                </div>


                <div className="col-12 col-lg-5">

                    <div className="card border-0 shadow-sm">

                        <div className="card-body p-3 p-md-4">

                            <h5 className="fw-bold mb-4">
                                ORDER SUMMARY
                            </h5>

                           

                            {cart.map((item, index) => (

                                <div
                                    key={`${item.productId}-${item.size}-${index}`}
                                    className="d-flex gap-3 mb-3"
                                >

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="rounded"
                                        style={{
                                            width: "70px",
                                            height: "90px",
                                            objectFit: "cover"
                                        }}
                                    />

                                    <div className="flex-grow-1">

                                        <h6 className="fw-bold mb-1">
                                            {item.brand}
                                        </h6>

                                        <p className="small text-muted mb-1">
                                            {item.name}
                                        </p>

                                        <p className="small mb-1">
                                            Size: {item.size}
                                        </p>

                                        <p className="small mb-0">
                                            Qty: {item.quantity}
                                        </p>

                                    </div>

                                    <strong className="text-nowrap">
                                        ₹
                                        {Number(item.price) *
                                            Number(item.quantity)}
                                    </strong>

                                </div>

                            ))}

                            <hr />

                          
                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Subtotal
                                </span>

                                <strong>
                                    ₹{subtotal}
                                </strong>

                            </div>

                          
                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Shipping
                                </span>

                                <strong>
                                    ₹{shipping}
                                </strong>

                            </div>

                            <hr />

                           
                            <div className="d-flex justify-content-between fs-5">

                                <strong>
                                    Total
                                </strong>

                                <strong>
                                    ₹{total}
                                </strong>

                            </div>

                           
                            <div className="d-flex justify-content-between mt-3 p-3 bg-light rounded">

                                <span>
                                    Payment
                                </span>

                                <strong>
                                    {paymentMethod === "COD"
                                        ? "COD"
                                        : "UPI"}
                                </strong>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Checkout;