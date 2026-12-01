const router = require('express').Router()
const jwt = require('jsonwebtoken')
const {parseCookie} = require('cookie')
const Blacklist = require('../../models/Blacklist')
const tokenSecret = process.env.tokenSecret || 'please set a real secret in proudction'

const User = require('../../models/User')

const verifyJwt = token => new Promise((resolve, reject) => {
  jwt.verify(token, tokenSecret, {}, (err, decoded) => err ? reject(err) : resolve(decoded))
})

router.use(async (req, res, next) => {
  if (!req.headers.cookies && !req.headers.cookie) {
    return res.status(401).json({
      user: 'Unauthorized',
      isAuthenticated: false
    })
  }
  if (req.user) {
    return next()
  }
  const userJwt = parseCookie(req.headers.cookies || req.headers.cookie).Authorization
  if (!userJwt) {
    return res.status(401).json({msg: 'Unauthorized'})
  }
  let plainToken
  try {
    plainToken = await verifyJwt(userJwt)
  } catch (err) {
    return res.status(401).json({msg: 'Unauthorized'})
  }
  try {
    const results = await Blacklist.find({
      userId: plainToken.id,
      token: userJwt
    })
    if (results.length > 0) {
      return res.status(401).json({msg: 'Unauthorized'})
    }
    req.user = await User.findOne({_id: plainToken.id})
    return next()
  } catch (err) {
    console.log('err checking token', err)
    return res.status(400).json({msg: 'bad request'})
  }
})

module.exports = router
