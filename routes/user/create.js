const router = require('express').Router()
const User = require('../../models/User')
const {randomUUID: uuid} = require('node:crypto')
const validator = require('validator')

router.post('/', async (req, res, next) => {
  if (!req.body || typeof req.body.username !== 'string') {
    return res.status(400).json({msg: 'Missing required fields'})
  }

  const username = validator.escape(req.body.username)

  try {
    const savedUser = await new User({
      _id: uuid(),
      username
    }).save()
    return res.status(201).json(savedUser)
  } catch (err) {
    console.log('error saving user:', err)
    return res.status(500).json({msg: 'Error saving user'})
  }
})

module.exports = router
