const router = require('express').Router()
const User = require('../../models/User')
const validator = require('validator')

router.delete('/:id', async (req, res, next) => {
  const userId = validator.escape(req.params.id)
  if (!validator.isUUID(userId)) {
    return res.status(400).json({msg: 'Invalid ID'})
  }
  try {
    await User.findByIdAndDelete(userId)
    return res.status(204).end()
  } catch (err) {
    console.log('Error deleting user', err)
    return res.status(500).json({msg: 'Error deleting user'})
  }
})

module.exports = router
