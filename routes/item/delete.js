const router = require('express').Router()
const Item = require('../../models/Item')
const validator = require('validator')

router.delete('/:id', async (req, res, next) => {
  const itemId = validator.escape(req.params.id)
  if (!validator.isUUID(itemId)) {
    return res.status(400).json({msg: 'Invalid ID'})
  }
  try {
    await Item.findByIdAndDelete(itemId)
    return res.status(204).end()
  } catch (err) {
    console.log('Error deleting item', err)
    return res.status(500).json({msg: 'Error deleting item'})
  }
})

module.exports = router
