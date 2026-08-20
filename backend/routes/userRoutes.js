const express = require("express");

const {
    register,
    sendOTP,
    verifyOTP,
    login,
    verifytoken,

    forgotPassword,
    verifyForgotOTP,
    resetPassword,

    getProfile,
    updateProfile,
    getWishlist,
    addWishlist,
    removeWishlist,
    createAdmin

} = require("../controller/userControler");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// ==========================================
// SIGNUP / OTP
// ==========================================

router.post("/send-otp", sendOTP);

router.post("/verify-otp", verifyOTP);

router.post("/register", register);


// ==========================================
// LOGIN
// ==========================================

router.post("/login", login);


// ==========================================
// HOME
// ==========================================

router.get(
    "/home",
    verifytoken,
    (req, res) =>
        res.json({
            success: true,
            message: "Welcome to Home Page",
            user: req.user
        })
);


// ==========================================
// FORGOT PASSWORD
// ==========================================

router.post(
    "/forgot-password",
    forgotPassword
);

router.post(
    "/verify-forgot-otp",
    verifyForgotOTP
);

router.post(
    "/reset-password/:token",
    resetPassword
);


// ==========================================
// PROFILE
// ==========================================

router.get(
    "/profile",
    authMiddleware,
    getProfile
);

router.put(
    "/profile",
    authMiddleware,
    updateProfile
);


// ==========================================
// WISHLIST
// ==========================================

router.get(
    "/wishlist",
    authMiddleware,
    getWishlist
);

router.post(
    "/wishlist",
    authMiddleware,
    addWishlist
);

router.delete(
    "/wishlist/:productId",
    authMiddleware,
    removeWishlist
);


// ==========================================
// ADMIN
// ==========================================

router.post(
    "/create-admin",
    createAdmin
);


module.exports = router;