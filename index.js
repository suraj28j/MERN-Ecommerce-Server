const express = require('express')
const dotenv = require('dotenv')
const mongoose = require("mongoose")
const coockieParser = require('cookie-parser')
const cors = require("cors");
const authRouter = require("./routes/auth/auth-routes")
const adminProductRouter = require("./routes/admin/products-routes")
const adminOrderRouter = require("./routes/admin/order-routes");
const shopProductsRouter = require("./routes/shop/products-routes")
const shopCartRouter = require("./routes/shop/cart-routes")
const shopAddressRouter = require("./routes/shop/address-routes")
const shopOrderRouter = require("./routes/shop/order-routes")
const shopSearchRouter = require("./routes/shop/search-routes")
const shopReviewRouter = require("./routes/shop/review-routes")
const commonFeatureRouter = require("./routes/common/feature-routes")


const app = express()
dotenv.config({ path: "./.env" })

const PORT = process.env.PORT || 8000

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB connection established");
    } catch (error) {
        console.log("DB connection errorr : ", error);
    }
}

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Cache-Control",
        "Expires",
        "Pragma"
    ],
    credentials: true
}))

app.use(coockieParser());
app.use(express.json());

app.use("/api/auth", authRouter)
app.use("/api/admin/products", adminProductRouter);
app.use("/api/admin/order", adminOrderRouter);

app.use("/api/shop/products", shopProductsRouter);
app.use("/api/shop/cart", shopCartRouter);
app.use("/api/shop/address", shopAddressRouter);
app.use("/api/shop/order", shopOrderRouter);
app.use("/api/shop/search", shopSearchRouter);
app.use("/api/shop/review", shopReviewRouter);

app.use("/api/common/feature", commonFeatureRouter);

connectDB().then(() => {
    app.listen(PORT)
    console.log(`Server is running on PORT : ${PORT}`);
}).catch((error) => {
    console.log(`ERROR : ${error}`);
})