const router = require('express').Router()
const Item = require('../../models/Item')
const validator = require('validator')
const escapeFields = require('../../lib/escapeFields')

router.put('/:id', async (req, res, next) => {
  const itemId = validator.escape(req.params.id)
  if (!validator.isUUID(itemId)) {
    return res.status(400).json({msg: 'Invalid ID'})
  }
  const escpQuery = escapeFields(req.body)
  try {
    const updatedItem = await Item.findOneAndUpdate({_id: itemId}, escpQuery, {new: true})
    return res.status(200).json(updatedItem)
  } catch (err) {
    console.log('error updating item:', err)
    return res.status(500).json({msg: 'Failed to update item'})
  }
})

module.exports = router
