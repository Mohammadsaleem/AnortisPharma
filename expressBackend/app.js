// app.js

import express from 'express';
import session from 'express-session';
import passport from 'passport';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import connectDB from './db/connectdb.js';
import initializePassport from './auth/passport-config.js';
import User from './models/User.js';
import webRouter from './routes/web.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/Auth';

// Connect to MongoDB
connectDB(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Initialize passport
initializePassport(passport);

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'mysecret',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// Mount API routes
app.use('/api', webRouter);

// Register Route
app.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check duplicate user
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Create new user
    const user = new User({ username, email });
    await user.setPassword(password);  // Hash password
    await user.save();                 // Save to MongoDB

    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    console.error("Error saving user:", err);  // <-- see real error
    res.status(500).json({ message: "Error registering user", error: err });
  }
});


// Login Route
app.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res.status(401).json({ message: info.message || 'Unauthorized' });
    }

    req.logIn(user, (err) => {
      if (err) return next(err);
      return res.status(200).json({ message: 'Login successful', user });
    });
  })(req, res, next);
});


// Logout Route
app.post('/logout', (req, res) => {
  req.logout(() => {
    res.json({ message: 'Logged out' });
  });
});

// Profile Route (Protected)
app.get('/profile', (req, res) => {
  if (req.isAuthenticated()) {
    res.json({ user: req.user });
  } else {
    res.status(401).json({ message: 'Not authenticated' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
