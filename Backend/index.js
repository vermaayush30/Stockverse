const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const session = require("express-session");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
const isProduction = process.env.NODE_ENV === "production";

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const passport = require("./config/passport");
const authRoutes = require("./routes/auth");
const isAuthenticated = require("./middleware/isAuthenticated");

const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

// Render (like most cloud platforms) sits behind a proxy that terminates
// HTTPS. Without this, Express doesn't realize the connection is secure,
// which breaks "secure" cookies in production.
if (isProduction) {
  app.set("trust proxy", 1);
}

// Comma-separated list of allowed frontend origins, read from an env var
// so you don't have to hardcode/change code between local and production.
// Falls back to your local dev URLs if the env var isn't set.
const allowedOrigins = (
  process.env.ALLOWED_ORIGINS || "http://localhost:3000,http://localhost:3001"
).split(",");

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(bodyParser.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 day
      httpOnly: true,
      secure: isProduction, // true in production (HTTPS), false for local http
      sameSite: isProduction ? "none" : "lax", // "none" required for cross-domain cookies in production
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth", authRoutes);

app.get("/allHoldings", async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.get("/allOrders", isAuthenticated, async (req, res) => {
  let allOrders = await OrdersModel.find({ user: req.user._id });
  res.json(allOrders);
});

app.post("/newOrder", isAuthenticated, async (req, res) => {
  let newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
    user: req.user._id,
  });

  await newOrder.save();

  res.send("Order saved!");
});

app.listen(PORT, () => {
  console.log("App started!");
  mongoose.connect(uri);
  console.log("DB started!");
});