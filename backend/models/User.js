const mongoose = require("mongoose");
const validator = require("validator");

// User account schema
const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [3, "Full name must be at least 3 characters"],
      maxlength: [50, "Full name cannot exceed 50 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,

      validate: {
        validator: validator.isEmail,
        message: "Please enter a valid email address",
      },
    },

    password: {
      type: String,
      select: false,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
    },

    profileImage: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Hide sensitive fields before sending user data
userSchema.methods.toJSON = function () {
  const user = this.toObject();

  delete user.password;
  delete user.__v;

  return user;
};

const User = mongoose.model("User", userSchema);

module.exports = User;
