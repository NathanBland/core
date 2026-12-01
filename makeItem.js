// Seeds items via the API. Item routes need a JWT cookie, so this signs up
// a throwaway user first and creates the items as that user.
// Usage: node makeItem.js [count]
const API = process.env.API_URL || 'http://127.0.0.1:3000'
const COUNT = Number(process.argv[2]) || 1000
const CONCURRENCY = 10

async function main () {
  // @faker-js/faker is ESM-only
  const {faker} = await import('@faker-js/faker')
  const signup = await fetch(`${API}/api/auth/local/signup`, {
    method: 'POST',
    headers: {'content-type': 'application/json'},
    body: JSON.stringify({
      username: `seed_${faker.string.alphanumeric(10)}`,
      password: faker.internet.password()
    })
  })
  if (!signup.ok) {
    throw new Error(`signup failed: ${signup.status} ${await signup.text()}`)
  }
  const {user} = await signup.json()
  const authCookie = signup.headers.getSetCookie()
    .map(c => c.split(';')[0])
    .find(c => c.startsWith('Authorization='))

  let next = 0
  const worker = async () => {
    while (next < COUNT) {
      next++
      const res = await fetch(`${API}/api/item`, {
        method: 'POST',
        headers: {'content-type': 'application/json', cookie: authCookie},
        body: JSON.stringify({
          itemType: 'note',
          content: faker.lorem.paragraph(),
          creator: user.id
        })
      })
      console.log(res.status, await res.json())
    }
  }
  await Promise.all(Array.from({length: CONCURRENCY}, worker))
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
