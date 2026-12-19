const express = require('express');
const session = require('express-session');
const pool = require('./db/pool');
const passport = require('passport');
const crypto = require('crypto');
const router = require('./routes');

const pgSession = require('connect-pg-simple')(session);

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.set('view engine', 'ejs');

const sessionStore = new pgSession({
  pool: pool,
  tableName: 'sessions',
  createTableIfMissing: true
});

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  store: sessionStore,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 // Equals 1 day
  }
}));

require('./config/passport');

//refresh middleware every single time we load a route
app.use(passport.initialize()); 
app.use(passport.session());

app.use(router);

app.listen(3000);
