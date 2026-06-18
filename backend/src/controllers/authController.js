const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

const generateToken = (admin) => {
  return jwt.sign(
    {
      id: admin._id,
      email: admin.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '7d',
    }
  );
};

// REGISTER ADMIN
exports.register = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required',
      });
    }

    // Check existing admin
    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      return res.status(400).json({
        message: 'Admin already exists',
      });
    }

    // Create admin
    const admin = await Admin.create({
      email,
      password,
      name,
    });

    // Generate token
    const token = generateToken(admin);

    res.status(201).json({
      success: true,
      message: 'Admin registered successfully',
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        name: admin.name,
      },
    });
  } catch (error) {
    console.error('[Register Error]', error);

    res.status(500).json({
      message: 'Server error during registration',
    });
  }
};

// LOGIN ADMIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required',
      });
    }

    // Find admin
    const admin = await Admin.findOne({
      email,
      isActive: true,
    });

    if (!admin) {
      return res.status(401).json({
        message: 'Invalid credentials',
      });
    }

    // Compare password
    const isPasswordValid = await admin.matchPassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid credentials',
      });
    }

    // Generate token
    const token = generateToken(admin);

    res.status(200).json({
      success: true,
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        name: admin.name,
      },
    });
  } catch (error) {
    console.error('[Login Error]', error);

    res.status(500).json({
      message: 'Server error during authentication',
    });
  }
};

// VERIFY TOKEN
exports.verifyToken = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      admin: req.admin,
    });
  } catch (error) {
    res.status(401).json({
      message: 'Invalid token',
    });
  }
};