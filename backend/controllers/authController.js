const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");


// GENERATE JWT TOKEN

const generateToken = (userId) => {

  return jwt.sign(
    {
      userId
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );

};


// SIGNUP

const signup = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      department,
      year,
      phone
    } = req.body;


    // CLEAN VALUES

    const cleanName =
      typeof name === "string"
        ? name.trim()
        : "";


    const cleanEmail =
      typeof email === "string"
        ? email.trim().toLowerCase()
        : "";


    const cleanDepartment =
      typeof department === "string"
        ? department.trim()
        : "";


    const cleanPhone =
      phone !== undefined &&
      phone !== null
        ? String(phone).trim()
        : "";


    const numericYear =
      Number(year);


    // REQUIRED FIELD VALIDATION

    if (
      !cleanName ||
      !cleanEmail ||
      !password ||
      !cleanDepartment ||
      year === undefined ||
      year === null ||
      year === "" ||
      !cleanPhone
    ) {

      return res.status(400).json({
        message:
          "Please fill all required fields."
      });

    }


    // NAME VALIDATION

    if (
      cleanName.length < 2 ||
      cleanName.length > 100
    ) {

      return res.status(400).json({
        message:
          "Full name must be between 2 and 100 characters."
      });

    }


    // EMAIL VALIDATION

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (
      !emailRegex.test(cleanEmail)
    ) {

      return res.status(400).json({
        message:
          "Please enter a valid email address."
      });

    }


    // DEPARTMENT VALIDATION

    if (
      cleanDepartment.length < 2 ||
      cleanDepartment.length > 100
    ) {

      return res.status(400).json({
        message:
          "Department must be between 2 and 100 characters."
      });

    }


    // YEAR VALIDATION

    if (
      !Number.isInteger(numericYear) ||
      numericYear < 1 ||
      numericYear > 4
    ) {

      return res.status(400).json({
        message:
          "Year must be a whole number between 1 and 4."
      });

    }


    // PHONE VALIDATION

    if (
      !/^\d{10}$/.test(cleanPhone)
    ) {

      return res.status(400).json({
        message:
          "Phone number must contain exactly 10 digits."
      });

    }


    // PASSWORD VALIDATION

    if (
      typeof password !== "string" ||
      password.length < 6
    ) {

      return res.status(400).json({
        message:
          "Password must be at least 6 characters."
      });

    }


    // CHECK EXISTING USER

    const existingUser =
      await User.findOne({
        email: cleanEmail
      });


    if (existingUser) {

      return res.status(409).json({
        message:
          "An account with this email already exists."
      });

    }


    // HASH PASSWORD

    const hashedPassword =
      await bcrypt.hash(
        password,
        12
      );


    // CREATE USER

    const user =
      await User.create({
        name: cleanName,
        email: cleanEmail,
        password: hashedPassword,
        department: cleanDepartment,
        year: numericYear,
        phone: cleanPhone,
        role: "student"
      });


    // GENERATE TOKEN

    const token =
      generateToken(user._id);


    // SUCCESS RESPONSE

    return res.status(201).json({

      message:
        "Account created successfully.",

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        department: user.department,
        year: user.year,
        phone: user.phone,
        role: user.role
      }

    });

  } catch (error) {

    console.error(
      "Signup error:",
      error
    );


    // DUPLICATE EMAIL

    if (
      error.code === 11000
    ) {

      return res.status(409).json({
        message:
          "An account with this email already exists."
      });

    }


    // MONGOOSE VALIDATION ERROR

    if (
      error.name === "ValidationError"
    ) {

      const message =
        Object.values(
          error.errors
        )
          .map(
            item => item.message
          )
          .join(" ");


      return res.status(400).json({
        message
      });

    }


    return res.status(500).json({
      message:
        "Server error while creating account."
    });

  }

};


// LOGIN

const login = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;


    // CLEAN EMAIL

    const cleanEmail =
      typeof email === "string"
        ? email.trim().toLowerCase()
        : "";


    // REQUIRED FIELD VALIDATION

    if (
      !cleanEmail ||
      !password
    ) {

      return res.status(400).json({
        message:
          "Email and password are required."
      });

    }


    // EMAIL VALIDATION

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (
      !emailRegex.test(cleanEmail)
    ) {

      return res.status(400).json({
        message:
          "Please enter a valid email address."
      });

    }


    // FIND USER

    const user =
      await User.findOne({
        email: cleanEmail
      });


    // DO NOT REVEAL WHETHER EMAIL EXISTS

    if (!user) {

      return res.status(401).json({
        message:
          "Invalid email or password."
      });

    }


    // COMPARE PASSWORD

    const isPasswordCorrect =
      await bcrypt.compare(
        password,
        user.password
      );


    if (!isPasswordCorrect) {

      return res.status(401).json({
        message:
          "Invalid email or password."
      });

    }


    // GENERATE TOKEN

    const token =
      generateToken(user._id);


    // SUCCESS RESPONSE

    return res.status(200).json({

      message:
        "Login successful.",

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        department: user.department,
        year: user.year,
        phone: user.phone,
        role: user.role
      }

    });

  } catch (error) {

    console.error(
      "Login error:",
      error
    );


    return res.status(500).json({
      message:
        "Server error while logging in."
    });

  }

};


// GET CURRENT LOGGED-IN USER

const getMe = async (req, res) => {

  try {

    const user =
      await User.findById(
        req.user._id
      ).select(
        "-password"
      );


    if (!user) {

      return res.status(404).json({
        message:
          "User not found."
      });

    }


    return res.status(200).json({

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        department: user.department,
        year: user.year,
        phone: user.phone,
        role: user.role
      }

    });

  } catch (error) {

    console.error(
      "Get current user error:",
      error
    );


    return res.status(500).json({
      message:
        "Server error while fetching user."
    });

  }

};


module.exports = {
  signup,
  login,
  getMe
};