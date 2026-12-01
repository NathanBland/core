// Seeds users via the API. Usage: node makeUser.js [count]
const API = process.env.API_URL || 'http://127.0.0.1:3000'
const COUNT = Number(process.argv[2]) || 1000
const CONCURRENCY = 10

async function main () {
  // @faker-js/faker is ESM-only
  const {faker} = await import('@faker-js/faker')
  let next = 0
  const worker = async () => {
    while (next < COUNT) {
      next++
      const res = await fetch(`${API}/api/user`, {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({username: faker.internet.username()})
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
