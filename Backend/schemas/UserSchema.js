const { Schema } = require("mongoose");
const passportLocalMongoosePkg = require("passport-local-mongoose");
const passportLocalMongoose = passportLocalMongoosePkg.default || passportLocalMongoosePkg;

const UserSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// This plugin automatically adds `username`, `hash`, and `salt` fields,
// plus .register(), .authenticate(), .serializeUser(), .deserializeUser()
UserSchema.plugin(passportLocalMongoose, {
  usernameField: "email", // log in with email instead of a separate username field
});

module.exports = { UserSchema };