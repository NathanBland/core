const router = require('express').Router()
const Item = require('../../models/Item')
const validator = require('validator')
const escapeFields = require('../../lib/escapeFields')
const sortOrder = require('../../lib/sortOrder')

router.get('/', async (req, res, next) => {
  const pageSize = 20
  const escpQuery = escapeFields(req.query)
  const currentPage = escpQuery.page > 0 ? escpQuery.page - 1 : 0
  const filter = escpQuery.filter || ''
  const filterOn = escpQuery.filterOn || ''
  const sortBy = escpQuery.sortBy || 'createdAt'
  const orderBy = escpQuery.orderBy || 'asc'
  const sortQuery = {
    [sortBy]: sortOrder(orderBy)
  }
  let filterQuery = {}
  if (filter.length > 0) {
    const regx = new RegExp(filter, 'i')
    if (filterOn.length > 0) {
      filterQuery = {
        [filterOn]: regx
      }
    } else {
      filterQuery = {
        content: regx
      }
    }
  }

  try {
    const itemCount = await Item.countDocuments(filterQuery)
    if (currentPage * pageSize > itemCount) {
      return res.status(400).json([])
    }
    const items = await Item.find(filterQuery)
      .limit(pageSize)
      .skip(currentPage * pageSize)
      .sort(sortQuery)
    return res.status(200).json({
      items,
      page: req.query.page || 1,
      total: itemCount,
      pageSize: pageSize
    })
  } catch (err) {
    console.log('Error finding item:', err)
    return res.status(500).json({msg: 'no item found'})
  }
})

router.get('/:id', async (req, res, next) => {
  const itemId = validator.escape(req.params.id)
  if (!validator.isUUID(itemId)) {
    return res.status(400).json({msg: 'Invalid ID'})
  }
  try {
    const item = await Item.findOne({_id: itemId})
    return res.status(200).json(item)
  } catch (err) {
    console.log('Error finding item:', err)
    return res.status(500).json({msg: 'no item found'})
  }
})

module.exports = router
