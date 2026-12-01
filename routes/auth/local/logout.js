const router = require('express').Router()
const Blacklist = require('../../../models/Blacklist')
const jwt = require('jsonwebtoken')
const {parseCookie} = require('cookie')
const tokenSecret = process.env.tokenSecret || 'please set a real secret in proudction'

const verifyJwt = token => new Promise((resolve, reject) => {
  jwt.verify(token, tokenSecret, {}, (err, decoded) => err ? reject(err) : resolve(decoded))
})

router.post('/', async (req, res, next) => {
  if (!req.headers.cookies && !req.headers.cookie) {
    return res.status(401).json({
      user: 'Unauthorized'
    })
  }
  const userJwt = parseCookie(req.headers.cookies || req.headers.cookie).Authorization
  let plainToken
  try {
    plainToken = await verifyJwt(userJwt)
  } catch (err) {
    return res.status(400).json({msg: 'bad request'})
  }
  try {
    const results = await Blacklist.find({
      userId: plainToken.id,
      token: userJwt
    })
    if (results.length > 0) {
      return res.status(401).json({msg: 'token already blacklisted'})
    }
    await Blacklist.create({
      userId: plainToken.id,
      token: userJwt
    })
    res.clearCookie('Authorization')
    // passport >= 0.6: logout is async, takes a callback and regenerates the
    // session (ends any passport session from the twitter login).
    await new Promise((resolve, reject) => req.logout(err => err ? reject(err) : resolve()))
    return res.status(205).end()
  } catch (err) {
    console.log('err blackisting token', err)
    return res.status(400).json({msg: 'bad request'})
  }
})

module.exports = router
