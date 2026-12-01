const jwt = require('jsonwebtoken')
const tokenSecret = process.env.tokenSecret || 'please set a real secret in proudction'

const signJwt = payload => new Promise((resolve, reject) => {
  jwt.sign(payload, tokenSecret, {expiresIn: '48h'}, (err, result) => err ? reject(err) : resolve(result))
})

// Signs a JWT for the user and sets it as the Authorization cookie.
async function setAuthCookie (res, user) {
  const userJwt = await signJwt({
    id: user._id,
    username: user.username
  })
  const expiresDate = new Date(Date.now() + 48 * 60 * 60 * 1000)
  res.cookie('Authorization', userJwt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires: expiresDate
  })
  return userJwt
}

module.exports = {setAuthCookie}
