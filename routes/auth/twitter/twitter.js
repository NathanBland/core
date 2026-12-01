const passport = require('passport')
const router = require('express').Router()
const OAuthStrategy = require('passport-oauth1').Strategy
const User = require('../../../models/User')

const config = require('../../../config')

if (config.twitter.TWITTER_CONSUMER_KEY && config.twitter.TWITTER_CONSUMER_SECRET) {
  passport.use('twitter', new OAuthStrategy({
    requestTokenURL: 'https://api.twitter.com/oauth/request_token',
    accessTokenURL: 'https://api.twitter.com/oauth/access_token',
    userAuthorizationURL: 'https://api.twitter.com/oauth/authenticate',
    consumerKey: config.twitter.TWITTER_CONSUMER_KEY,
    consumerSecret: config.twitter.TWITTER_CONSUMER_SECRET,
    callbackURL: config.twitter.callbackURL
  }, async (token, tokenSecret, profile, done) => {
    try {
      const {doc: user} = await User.findOrCreate({
        'twitter.id': profile.id
      })
      return done(null, user)
    } catch (err) {
      return done(err)
    }
  }))

  router.get('/', passport.authenticate('twitter'))

  router.get('/callback', passport.authenticate('twitter', {
    successRedirect: '/twitterSuccess',
    failureRedirect: '/twitterFail'
  }))
} else {
  router.use((req, res) => res.status(501).json({msg: 'Twitter login is not configured'}))
}

module.exports = router
