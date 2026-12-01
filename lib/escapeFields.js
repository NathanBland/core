const validator = require('validator')

// HTML-escapes every value of a flat object. Non-string values are rejected
// with a 400, which Express 5 forwards to the error handler from async routes.
function escapeFields (obj = {}) {
  return Object.fromEntries(Object.entries(obj).map(([key, value]) => {
    if (typeof value !== 'string') {
      const err = new Error(`Invalid value for ${key}`)
      err.status = 400
      err.expose = true
      throw err
    }
    return [key, validator.escape(value)]
  }))
}

module.exports = escapeFields
