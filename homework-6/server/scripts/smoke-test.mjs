const base = 'http://127.0.0.1:3000/api/items'

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(base)
      if (response.ok) return
    } catch { /* The server is still starting. */ }
    await new Promise(resolve => setTimeout(resolve, 500))
  }
  throw new Error('NestJS did not become ready within 15 seconds.')
}

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

await waitForServer()

const initial = await fetch(base)
assert(initial.status === 200, 'GET should return HTTP 200.')
assert(JSON.stringify(await initial.json()) === '[]', 'Fresh in-memory collection should be empty.')

const createdResponse = await fetch(base, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Smoke test note', subject: 'Computer Science', content: 'A note created by the automated API check.' }),
})
assert(createdResponse.status === 201, 'Valid POST should return HTTP 201.')
const created = await createdResponse.json()
assert(created.title === 'Smoke test note' && created.id && created.createdAt, 'POST should return the created item.')

for (const title of ['', '   ']) {
  const invalidResponse = await fetch(base, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, subject: 'Computer Science', content: 'Should be rejected.' }),
  })
  assert(invalidResponse.status === 400, 'Blank or whitespace-only title should return HTTP 400.')
  const unchanged = await (await fetch(base)).json()
  assert(unchanged.length === 1 && unchanged[0].id === created.id, 'Invalid POST must not modify the collection.')
}

const finalResponse = await fetch(base)
const finalItems = await finalResponse.json()
assert(finalItems.length === 1 && finalItems[0].id === created.id, 'Invalid POST must not modify the collection.')
console.log('PASS: GET empty, valid POST (201), invalid empty and whitespace POST (400), GET unchanged after invalid POST.')
