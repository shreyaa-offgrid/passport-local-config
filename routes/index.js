const {Router} = require('express');
const passport = require('passport');
const {genPassword} = require('../lib/passwordUtils');
const pool = require('../db/pool');

const router =  Router();

//POST ROUTES

router.post('/login', passport.authenticate('local'), (req, res, next)=>{

});

router.post('/register', (req, res, next)=>{
  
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