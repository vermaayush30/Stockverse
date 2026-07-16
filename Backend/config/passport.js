const passport = require("passport");

const { UserModel } = require("../model/UserModel");

// passport-local-mongoose provides these as static methods on the model —
// no need to write bcrypt comparison or serialize/deserialize logic by hand.
passport.use(UserModel.createStrategy());
passport.serializeUser(UserModel.serializeUser());
passport.deserializeUser(UserModel.deserializeUser());

module.exports = passport;