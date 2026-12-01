const router = require('express').Router()
const Item = require('../../models/Item')
const uuid = require('uuid/v4')
const validator = require('validator')
const escapeFields = require('../../lib/escapeFields')

router.post('/', async (req, res, next) => {
  if (!req.body) {
    return res.status(400).json({msg: 'Missing required fields'})
  }
  if (req.body.creator !== undefined && !validator.isUUID(String(req.body.creator))) {
    return res.status(400).json({msg: 'Invalid request body.'})
  }
  const escapedItem = escapeFields(req.body)

  try {
    const savedItem = await new Item({...escapedItem, _id: uuid()}).save()
    return res.status(201).json(savedItem)
  } catch (err) {
    console.log('error saving item:', err)
    return res.status(500).json({msg: 'Error saving item'})
  }
})

module.exports = router
