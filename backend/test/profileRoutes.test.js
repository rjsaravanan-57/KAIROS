import assert from 'node:assert/strict'
import test from 'node:test'
import mongoose from 'mongoose'
import BuyerProfile from '../src/models/BuyerProfile.js'
import FarmerProfile from '../src/models/FarmerProfile.js'
import User from '../src/models/User.js'

process.env.JWT_SECRET = 'phase-four-test-secret'

const [{ app }, { default: jwt }] = await Promise.all([
  import('../src/app.js'),
  import('jsonwebtoken'),
])

async function startServer(t) {
  const server = app.listen(0, '127.0.0.1')
  await new Promise((resolve) => server.once('listening', resolve))
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve())
  }))
  return `http://127.0.0.1:${server.address().port}`
}

function createUser(role, id) {
  return {
    _id: new mongoose.Types.ObjectId(id),
    name: `${role} user`,
    email: `${role}@example.test`,
    phone: '+12345678901',
    role,
    accountStatus: 'active',
    verificationStatus: 'unverified',
    passwordHash: 'must-not-be-returned',
  }
}

function tokenFor(user) {
  return jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET)
}

test('all farmer and buyer endpoints reject unauthenticated requests', async (t) => {
  const baseUrl = await startServer(t)
  const requests = [
    { path: '/api/farmers/me', method: 'GET' },
    { path: '/api/farmers/me', method: 'PATCH' },
    { path: '/api/farmers/dashboard', method: 'GET' },
    { path: '/api/buyers/me', method: 'GET' },
    { path: '/api/buyers/me', method: 'PATCH' },
    { path: '/api/buyers/dashboard', method: 'GET' },
  ]

  for (const { path, method } of requests) {
    const response = await fetch(`${baseUrl}${path}`, { method })
    assert.equal(response.status, 401, `${method} ${path}`)
  }

  const healthResponse = await fetch(`${baseUrl}/api/health`)
  assert.equal(healthResponse.status, 200)
  assert.equal((await healthResponse.json()).success, true)

  const authResponse = await fetch(`${baseUrl}/api/auth/me`)
  assert.equal(authResponse.status, 401)
})

test('farmer and buyer roles cannot call the other role endpoints', async (t) => {
  const baseUrl = await startServer(t)
  const originalFindById = User.findById
  const farmer = createUser('farmer', '64b000000000000000000003')
  const buyer = createUser('buyer', '64b000000000000000000004')
  t.after(() => {
    User.findById = originalFindById
  })

  for (const [user, path] of [
    [farmer, '/api/buyers/me'],
    [farmer, '/api/buyers/dashboard'],
    [buyer, '/api/farmers/me'],
    [buyer, '/api/farmers/dashboard'],
  ]) {
    User.findById = async () => user
    const response = await fetch(`${baseUrl}${path}`, {
      headers: { Authorization: `Bearer ${tokenFor(user)}` },
    })
    assert.equal(response.status, 403, path)
  }
})

test('authenticated owners can read and update only their matching profiles', async (t) => {
  const baseUrl = await startServer(t)
  const originalUserFindById = User.findById
  const originalFarmerFindOne = FarmerProfile.findOne
  const originalFarmerUpdate = FarmerProfile.findOneAndUpdate
  const originalBuyerFindOne = BuyerProfile.findOne
  const originalBuyerUpdate = BuyerProfile.findOneAndUpdate
  const farmer = createUser('farmer', '64b000000000000000000005')
  const buyer = createUser('buyer', '64b000000000000000000006')

  t.after(() => {
    User.findById = originalUserFindById
    FarmerProfile.findOne = originalFarmerFindOne
    FarmerProfile.findOneAndUpdate = originalFarmerUpdate
    BuyerProfile.findOne = originalBuyerFindOne
    BuyerProfile.findOneAndUpdate = originalBuyerUpdate
  })

  const farmerProfile = { user: farmer._id, farmName: 'North Farm' }
  const buyerProfile = { user: buyer._id, businessName: 'Market Co' }
  User.findById = async (id) => id.toString() === farmer._id.toString() ? farmer : buyer
  FarmerProfile.findOne = (filter) => {
    assert.equal(filter.user.toString(), farmer._id.toString())
    return { lean: async () => farmerProfile }
  }
  BuyerProfile.findOne = (filter) => {
    assert.equal(filter.user.toString(), buyer._id.toString())
    return { lean: async () => buyerProfile }
  }

  const farmerRead = await fetch(`${baseUrl}/api/farmers/me`, {
    headers: { Authorization: `Bearer ${tokenFor(farmer)}` },
  })
  const farmerReadBody = await farmerRead.json()
  assert.equal(farmerRead.status, 200)
  assert.equal(farmerReadBody.data.profile.farmName, 'North Farm')
  assert.equal('passwordHash' in farmerReadBody.data.user, false)

  FarmerProfile.findOneAndUpdate = (filter, update, options) => {
    assert.equal(filter.user.toString(), farmer._id.toString())
    assert.deepEqual(update, { $set: { location: 'Madurai' } })
    assert.equal(options.runValidators, true)
    return { lean: async () => ({ ...farmerProfile, location: 'Madurai' }) }
  }
  const farmerUpdate = await fetch(`${baseUrl}/api/farmers/me`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${tokenFor(farmer)}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ location: 'Madurai' }),
  })
  assert.equal(farmerUpdate.status, 200)

  const buyerRead = await fetch(`${baseUrl}/api/buyers/me`, {
    headers: { Authorization: `Bearer ${tokenFor(buyer)}` },
  })
  assert.equal(buyerRead.status, 200)
  assert.equal((await buyerRead.json()).data.profile.businessName, 'Market Co')

  BuyerProfile.findOneAndUpdate = (filter, update) => {
    assert.equal(filter.user.toString(), buyer._id.toString())
    assert.deepEqual(update, { $set: { location: 'Coimbatore' } })
    return { lean: async () => ({ ...buyerProfile, location: 'Coimbatore' }) }
  }
  const buyerUpdate = await fetch(`${baseUrl}/api/buyers/me`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${tokenFor(buyer)}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ location: 'Coimbatore' }),
  })
  assert.equal(buyerUpdate.status, 200)
})

test('profile endpoints reject protected and invalid updates', async (t) => {
  const baseUrl = await startServer(t)
  const originalFindById = User.findById
  const farmer = createUser('farmer', '64b000000000000000000007')
  User.findById = async () => farmer
  t.after(() => {
    User.findById = originalFindById
  })

  for (const [body, expectedStatus] of [
    [{ role: 'buyer' }, 403],
    [{ farmSize: { value: -1 } }, 400],
    [{ unknownField: true }, 400],
  ]) {
    const response = await fetch(`${baseUrl}/api/farmers/me`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${tokenFor(farmer)}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })
    assert.equal(response.status, expectedStatus)
  }
})
