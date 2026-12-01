const passport = require('passport')
const router = require('express').Router()
const User = require('../../../models/User')

passport.serializeUser((user, done) => {
  done(null, user.id)
})

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id)
    return done(null, user || false)
  } catch (err) {
    return done(err)
  }
})

router.use('/', require('./twitter'))

module.exports = router