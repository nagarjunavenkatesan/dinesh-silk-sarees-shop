const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { pool } = require('./db');
require('dotenv').config();

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const [rows] = await pool.query('SELECT id, name, email, avatar, role FROM users WHERE id = ?', [id]);
    done(null, rows[0]);
  } catch (error) {
    done(error, null);
  }
});

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL,
  scope: ['profile', 'email']
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const [existing] = await pool.query('SELECT * FROM users WHERE google_id = ?', [profile.id]);
    
    if (existing.length > 0) {
      return done(null, existing[0]);
    }

    const [existingEmail] = await pool.query('SELECT * FROM users WHERE email = ?', [profile.emails[0].value]);
    
    if (existingEmail.length > 0) {
      await pool.query('UPDATE users SET google_id = ?, avatar = ? WHERE email = ?',
        [profile.id, profile.photos?.[0]?.value || null, profile.emails[0].value]);
      const [updated] = await pool.query('SELECT * FROM users WHERE email = ?', [profile.emails[0].value]);
      return done(null, updated[0]);
    }

    const [result] = await pool.query(
      'INSERT INTO users (name, email, google_id, avatar, role) VALUES (?, ?, ?, ?, ?)',
      [profile.displayName, profile.emails[0].value, profile.id, profile.photos?.[0]?.value || null, 'user']
    );

    const [newUser] = await pool.query('SELECT * FROM users WHERE id = ?', [result.insertId]);
    done(null, newUser[0]);
  } catch (error) {
    done(error, null);
  }
}));

module.exports = passport;
