const router = require('express').Router()
const Blacklist = require('../../../models/Blacklist')
const jwt = require('jsonwebtoken')
const cookie = require('cookie')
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
  const userJwt = cookie.parse(req.headers.cookies || req.headers.cookie).Authorization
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
    return res.status(205).end()
  } catch (err) {
    console.log('err blackisting token', err)
    return res.status(400).json({msg: 'bad request'})
  }
})

module.exports = router
