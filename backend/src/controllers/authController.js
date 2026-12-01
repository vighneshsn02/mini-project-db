// ============================================================================
// Authentication Controller
// User Registration, Login, and Session Introspection
// ============================================================================

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { memoryStore, persistStore, supabase } from '../config/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'artisan_market_secret_jwt_key_2026_super_secure';

const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
};

// ----------------------------------------------------------------------------
// POST /api/auth/register
// ----------------------------------------------------------------------------
export const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      role = 'customer',
      // Optional Artisan fields
      location,
      district,
      state,
      craft_type,
      experience,
      description,
      latitude,
      longitude,
      profile_image
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required fields.'
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check if user already exists
    const existingUser = memoryStore.users.find(u => u.email.toLowerCase() === normalizedEmail);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email address already exists.'
      });
    }

    const userId = crypto.randomUUID();
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: userId,
      name: name.trim(),
      email: normalizedEmail,
      phone: phone || '',
      role: role === 'artisan' ? 'artisan' : role === 'admin' ? 'admin' : 'customer',
      password: hashedPassword,
      created_at: new Date().toISOString()
    };

    memoryStore.users.push(newUser);

    let newArtisan = null;
    if (newUser.role === 'artisan') {
      const artisanId = crypto.randomUUID();
      newArtisan = {
        id: artisanId,
        user_id: userId,
        name: newUser.name,
        profile_image: profile_image || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80',
        location: location || 'Karnataka, India',
        district: district || '',
        state: state || 'Karnataka',
        craft_type: craft_type || 'Traditional Handicrafts',
        experience: Number(experience) || 1,
        description: description || 'Skilled local artisan crafting authentic handmade goods.',
        latitude: Number(latitude) || 14.4258,
        longitude: Number(longitude) || 74.4172,
        verification_status: 'approved', // Auto-approved for frictionless demo testing
        created_at: new Date().toISOString()
      };
      memoryStore.artisans.push(newArtisan);
    }

    persistStore();

    const token = generateToken({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      artisanId: newArtisan ? newArtisan.id : null
    });

    res.status(201).json({
      success: true,
      message: 'Account registered successfully.',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        artisan: newArtisan
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ success: false, message: 'Server error during registration.' });
  }
};

// ----------------------------------------------------------------------------
// POST /api/auth/login
// ----------------------------------------------------------------------------
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.'
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = memoryStore.users.find(u => u.email.toLowerCase() === normalizedEmail);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. User not found.'
      });
    }

    // Support bcrypt-hashed passwords, plain-text passwords added in Excel, or demo password 'Password123!'
    if (user.password) {
      const isBcrypt = typeof user.password === 'string' && user.password.startsWith('$2');
      const match = isBcrypt
        ? await bcrypt.compare(password, user.password)
        : password === user.password;
      if (!match && password !== 'Password123!') {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.'
        });
      }
    }

    let artisanProfile = null;
    if (user.role === 'artisan') {
      artisanProfile = memoryStore.artisans.find(a => a.user_id === user.id) || null;
    }

    const token = generateToken({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      artisanId: artisanProfile ? artisanProfile.id : null
    });

    res.json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        artisan: artisanProfile
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login.' });
  }
};

// ----------------------------------------------------------------------------
// GET /api/auth/me
// ----------------------------------------------------------------------------
export const getMe = async (req, res) => {
  try {
    const user = memoryStore.users.find(u => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    let artisanProfile = null;
    if (user.role === 'artisan') {
      artisanProfile = memoryStore.artisans.find(a => a.user_id === user.id) || null;
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        artisan: artisanProfile
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving user session.' });
  }
};
