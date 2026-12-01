const router = require('express').Router()
const {randomUUID: uuid} = require('node:crypto')
const validator = require('validator')
const {setAuthCookie} = require('../../../lib/authCookie')

const User = require('../../../models/User')
const Authenticate = User.authenticate()

// api/auth/local/signup
router.post('/', async (req, res, next) => {
  try {
    const username = validator.escape(req.body?.username ?? '')
    const password = validator.escape(req.body?.password ?? '')

    await User.register(new User({
      _id: uuid(),
      username
    }), password)
    const authUser = await Authenticate(username, password)
    if (!authUser.user) {
      return res.status(403).json({msg: 'Invalid username or password'})
    }
    await setAuthCookie(res, authUser.user)
    const savedUser = await authUser.user.save()
    return res.status(201).json({
      user: {
        id: savedUser._id,
        username: savedUser.username
      },
      isAuthenticated: true
    })
  } catch (err) {
    console.log('err saving user:', err)
    return res.status(500).json({msg: 'Error creating user'})
  }
})

module.exports = router
