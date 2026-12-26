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

function post(body) {
  return fetch(base, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

async function getItems() {
  const res = await fetch(base)
  assert(res.status === 200, 'GET should return HTTP 200.')
  return res.json()
}

await waitForServer()
assert(JSON.stringify(await getItems()) === '[]', 'Fresh in-memory collection should be empty.')

const valid = { title: 'Smoke test note', subject: 'Computer Science', content: 'A note created by the automated API check.' }
const createdResponse = await post({ ...valid, title: '  Smoke test note  ' })
assert(createdResponse.status === 201, 'Valid POST should return HTTP 201.')
const created = await createdResponse.json()
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
assert(created.title === valid.title && uuid.test(created.id) && Number.isFinite(Date.parse(created.createdAt)), 'POST should return trimmed data, a UUID v4 and timestamp.')

const secondResponse = await post(valid)
assert(secondResponse.status === 201, 'Second valid POST should return HTTP 201.')
const second = await secondResponse.json()
assert(uuid.test(second.id) && second.id !== created.id, 'Each record must receive its own UUID.')
const expected = [second, created]
assert(JSON.stringify(await getItems()) === JSON.stringify(expected), 'GET should return both records, newest first.')

for (const [field, limit] of [['title', 100], ['subject', 80], ['content', 2000]]) {
  for (const invalid of ['', '   ', null, 123, [], 'x'.repeat(limit + 1), undefined]) {
    const response = await post({ ...valid, [field]: invalid })
    assert(response.status === 400, `Invalid ${field} should return HTTP 400.`)
    const body = await response.json()
    assert(typeof body.message === 'string' && body.message.includes(field), 'Validation error should identify its field.')
    assert(JSON.stringify(await getItems()) === JSON.stringify(expected), 'Invalid POST must not modify the collection.')
  }
}

for (const invalidBody of [[], null]) {
  const response = await post(invalidBody)
  assert(response.status === 400, 'Invalid body should return HTTP 400.')
  assert(JSON.stringify(await getItems()) === JSON.stringify(expected), 'Invalid body must not change the collection.')
}

console.log('PASS: GET empty and populated; POST 201 with trimmed fields and distinct UUIDs; invalid fields (blank, whitespace, wrong type, too long, missing) and invalid bodies return 400; GET unchanged after every rejected POST.')
