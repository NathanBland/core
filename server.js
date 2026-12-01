const express = require('express')
const helmet = require('helmet')
const mongoose = require('mongoose')
const cookieParser = require('cookie-parser')
const passport = require('passport')
const session = require('express-session')
const MongoStore = require('connect-mongo')
const tokenSecret = process.env.tokenSecret || 'please set a real secret in proudction'

const morgan = require('morgan')


const app = express()
app.use(helmet())
const router = express.Router()

const dbURL = process.env.dbURL || 'mongodb://core-db:27017/core'
mongoose.connect(dbURL).catch(err => {
  console.log('error connecting to mongo:', err)
  process.exit(1)
})

const port = process.env.PORT || 3000
const server = require('http').Server(app)

app.use(cookieParser())

app.use(express.json())

const sessionStore = MongoStore.create({
  clientPromise: mongoose.connection.asPromise().then(conn => conn.getClient())
})

app.use(session({
  secret: tokenSecret,
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  proxy: true,
  cookie: {
    secure: true
  }
}))

app.use(passport.initialize())
app.use(passport.session())

app.use(morgan('dev'))
app.use(router)

app.use('/api', require('./routes'))

app.get('/', (req, res) => {
  return res.status(200).json({msg: 'Welcome to the api'})
})

// Express 5 forwards rejected promises from async handlers here.
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500
  if (status >= 500) {
    console.log('unhandled error:', err)
  }
  if (res.headersSent) {
    return next(err)
  }
  return res.status(status).json({msg: err.expose ? err.message : 'Internal server error'})
})

server.listen(port)
