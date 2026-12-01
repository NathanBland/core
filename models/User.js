const mongoose = require('mongoose')
const {randomUUID: uuid} = require('node:crypto')
const findOrCreate = require('mongoose-findorcreate')

const User = new mongoose.Schema({
  _id: {
    type: String,
    default: () => uuid()
  },
  username: String,
  twitterId: String,
  twitter: {
    id: String,
    token: String,
    displayName: String,
    username: String
  },
  perferences: mongoose.SchemaTypes.Mixed
}, {timestamps: true})

// passport-local-mongoose 9 is compiled TypeScript; the plugin is the default export.
User.plugin(require('passport-local-mongoose').default)
User.plugin(findOrCreate)

module.exports = mongoose.model('User', User)