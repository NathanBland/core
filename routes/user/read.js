const router = require('express').Router()
const User = require('../../models/User')
const validator = require('validator')
const escapeFields = require('../../lib/escapeFields')
const sortOrder = require('../../lib/sortOrder')

router.get('/', async (req, res, next) => {
  const pageSize = 20
  const escpQuery = escapeFields(req.query)
  const currentPage = parseInt(escpQuery.page) > 0 ? parseInt(escpQuery.page) - 1 : 0
  const filter = escpQuery.filter || ''
  const sortBy = escpQuery.sortBy || 'username'
  const orderBy = escpQuery.orderBy || 'asc'
  const sortQuery = {
    [sortBy]: sortOrder(orderBy)
  }
  const filterQuery = {
    username: new RegExp(filter, 'i')
  }

  try {
    const userCount = await User.countDocuments(filterQuery)
    if (currentPage * pageSize > userCount) {
      return res.status(400).json([])
    }
    const users = await User.find(filterQuery)
      .limit(pageSize)
      .skip(currentPage * pageSize)
      .sort(sortQuery)
    return res.status(200).json({
      users,
      page: escpQuery.page || 1,
      total: userCount,
      pageSize: pageSize
    })
  } catch (err) {
    console.log('Error finding user:', err)
    return res.status(500).json({msg: 'no user found'})
  }
})

router.get('/:id', async (req, res, next) => {
  const userId = validator.escape(req.params.id)
  if (!validator.isUUID(userId)) {
    return res.status(400).json({msg: 'Invalid ID'})
  }
  try {
    const user = await User.findOne({_id: userId})
    return res.status(200).json(user)
  } catch (err) {
    console.log('Error finding user:', err)
    return res.status(500).json({msg: 'no user found'})
  }
})

module.exports = router
