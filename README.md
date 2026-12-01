# core
An express.js powered json api built for the "core" series.

Requires Node.js 22 or later (see `.nvmrc`) and MongoDB.

## Getting started
```
$ git clone git@github.com:NathanBland/core.git
$ cd core
```

```
$ docker compose up
```

Or locally, against your own MongoDB:

```
$ npm install
$ dbURL=mongodb://127.0.0.1:27017/core npm run dev
```

### Environment
- `dbURL`: MongoDB connection string (default `mongodb://core-db:27017/core`)
- `tokenSecret`: JWT and session secret
- `PORT`: listen port (default 3000)
- `TWITTER_CONSUMER_KEY`, `TWITTER_CONSUMER_SECRET`, `TWITTER_CALLBACK_URL`: twitter login is only enabled when the keys are set
