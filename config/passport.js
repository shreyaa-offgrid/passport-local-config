const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const pool = require('../db/pool');
const { validPassword } = require('../lib/passwordUtils');

// const customFields = {
//   usernameField: 'uname',
//   passwordField: 'pw'
// };

const verifyCallback = async(username, password, done) =>{
  try{
      const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
      const user = result.rows[0];
      //null-not an error, false-also no user
      if(!user) return done(null, false);

      const isValid = validPassword(password, user.hash, user.salt);

      if(isValid){
        //null-not an error, user-but there is a user
        return done(null, user);
      }else{
        return done(null, false);
      }
    } catch(error){
      done(error);
    }
}

const strategy = new LocalStrategy(verifyCallback);

passport.use(strategy);

passport.serializeUser((user, done)=>{
  done(null, user.id);
});

passport.deserializeUser(async (userId, done)=>{
  try{
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
    const user = result.rows[0];
    if(!user) return done(null, false);
    done(null, user);
  } catch(error){
    done(error);
  }
})