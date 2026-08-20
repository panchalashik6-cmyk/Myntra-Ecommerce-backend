const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const userRouter = require("./routes/userRoutes");
const productRouter = require("./routes/productRoutes");
const orderRouter = require("./routes/orderRoutes");
const adminRouter = require("./routes/adminRoutes");

const app = express();

const PORT = process.env.PORT || 8080;

// ===============================
// MIDDLEWARE
// ===============================

app.use(cors());
app.use(express.json());


// ===============================
// HOME ROUTE
// ===============================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Myntra Backend Server is Running"
    });
});


// ===============================
// USER ROUTES
// ===============================

app.use("/user", userRouter);


// ===============================
// PRODUCT ROUTES
// ===============================

app.use("/products", productRouter);


// ===============================
// ORDER ROUTES
// ===============================

app.use("/orders", orderRouter);
app.use("/admin", adminRouter);


// ===============================
// DATABASE + SERVER
// ===============================

connectDB()
    .then(() => {

        app.listen(PORT, () => {

            console.log(
                `Server running at http://localhost:${PORT}`
            );

        });

    })
    .catch((error) => {

        console.error(
            "Database connection failed:",
            error.message
        );

    });