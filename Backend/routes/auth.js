const express = require("express");
const passport = require("passport");

const { UserModel } = require("../model/UserModel");

const router = express.Router();

// SIGNUP
router.post("/signup", async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  // Check for an existing account ourselves first. passport-local-mongoose's
  // own internal duplicate check can throw in a way Node can't catch cleanly,
  // crashing the whole server — checking manually avoids that path entirely.
  const existingUser = await UserModel.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    return res.status(409).json({ message: "An account with this email already exists." });
  }

  // .register() is provided by passport-local-mongoose — it hashes the
  // password and saves the user in one step.
  UserModel.register(new UserModel({ email: email.toLowerCase() }), password, (err, user) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Something went wrong during signup." });
    }

    // log the user in immediately after signup
    req.login(user, (err) => {
      if (err) {
        return res.status(500).json({ message: "Signup succeeded, but login failed." });
      }
      return res.status(201).json({
        message: "Account created successfully.",
        user: { id: user._id, email: user.email },
      });
    });
  });
});

// LOGIN
router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return res.status(500).json({ message: "Something went wrong during login." });
    }
    if (!user) {
      return res.status(401).json({ message: info?.message || "Invalid email or password." });
    }

    req.login(user, (err) => {
      if (err) {
        return res.status(500).json({ message: "Login failed." });
      }
      return res.json({
        message: "Logged in successfully.",
        user: { id: user._id, email: user.email },
      });
    });
  })(req, res, next);
});

// LOGOUT
router.post("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed." });
    }
    res.json({ message: "Logged out successfully." });
  });
});

// CURRENT USER — used by both frontend apps to check "am I logged in?"
router.get("/user", (req, res) => {
  if (req.isAuthenticated()) {
    return res.json({
      user: { id: req.user._id, email: req.user.email },
    });
  }
  res.status(401).json({ user: null });
});

module.exports = router;