const {Router} = require('express');
const passport = require('passport');
const {genPassword} = require('../lib/passwordUtils');
const pool = require('../db/pool');

const router =  Router();

//POST ROUTES

router.post('/login', passport.authenticate('local', {
  failureRedirect: '/login-failure',
  successRedirect: '/login-success'
}));

router.post('/register',async (req, res, next)=>{
  try{
    const {salt, hash} = genPassword(req.body.password);

    const newUser = await pool.query(
      `INSERT INTO users (username, hash, salt) 
      VALUES ($1, $2, $3) 
      RETURNING *`, 
      [req.body.username, hash, salt]
    );
    res.redirect('/login');
  }catch(error){
    next(error);
  }
});

//GET ROUTES

router.get('/', (req, res)=>{
  res.render('home');
});

router.get('/login', (req, res)=>{
  res.render('login');
})

router.get('/register', (req, res)=>{
  res.render('register');
})

router.get('/protected-route', (req, res)=>{
  res.render('protected-route', {
    isAuthenticated: req.isAuthenticated()
  });
})

router.get('/logout', (req, res)=>{
  req.logout((err)=>{
    if(err) return next(err);
    res.redirect('/protected-route');
  })
})

router.get('/login-success', (req, res)=>{
  res.render('login-success');
})

router.get('/login-failure', (req, res)=>{
  res.render('login-failure');
})

module.exports = router;