const router = require('express').Router()
const validator = require('validator')
const {setAuthCookie} = require('../../../lib/authCookie')

const User = require('../../../models/User')
const Authenticate = User.authenticate()

// api/auth/local/login
router.post('/', async (req, res, next) => {
  try {
    const username = validator.escape(req.body?.username ?? '')
    const password = validator.escape(req.body?.password ?? '')
    const authUser = await Authenticate(username, password)
    if (!authUser.user) {
      throw new Error('Invalid username or password')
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
    return res.status(500).json({msg: 'Invalid username or password'})
  }
})

module.exports = router
