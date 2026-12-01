const config = {
  twitter: {
    // Twitter login is only enabled when both keys are set.
    TWITTER_CONSUMER_KEY: process.env.TWITTER_CONSUMER_KEY || '',
    TWITTER_CONSUMER_SECRET: process.env.TWITTER_CONSUMER_SECRET || '',
    callbackURL: process.env.TWITTER_CALLBACK_URL || 'https://core.api.local/api/auth/twitter/callback'
  }
}

module.exports = config
