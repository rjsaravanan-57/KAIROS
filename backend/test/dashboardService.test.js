import assert from 'node:assert/strict'
import test from 'node:test'
import CropListing from '../src/models/CropListing.js'
import Order from '../src/models/Order.js'
import PurchaseRequest from '../src/models/PurchaseRequest.js'
import { getBuyerDashboard, getFarmerDashboard } from '../src/services/profileService.js'

function mockCounts(t, model, baseResult, calls) {
  const original = model.countDocuments
  model.countDocuments = (filter) => {
    calls.push(filter)
    return Promise.resolve(baseResult + calls.length - 1)
  }
  t.after(() => {
    model.countDocuments = original
  })
}

test('farmer dashboard count queries are scoped to that farmer', async (t) => {
  const userId = '64b000000000000000000001'
  const listingQueries = []
  const orderQueries = []
  mockCounts(t, CropListing, 10, listingQueries)
  mockCounts(t, Order, 20, orderQueries)

  const data = await getFarmerDashboard(userId)
  assert.deepEqual(data, {
    cropListings: { total: 10, active: 11 },
    orders: { total: 20, completed: 21, pending: 22 },
  })
  assert.deepEqual(listingQueries, [
    { farmer: userId },
    { farmer: userId, status: 'active' },
  ])
  assert.deepEqual(orderQueries, [
    { farmer: userId },
    { farmer: userId, status: 'completed' },
    { farmer: userId, status: 'pending' },
  ])
})

test('buyer dashboard count queries are scoped to that buyer', async (t) => {
  const userId = '64b000000000000000000002'
  const orderQueries = []
  const requestQueries = []
  mockCounts(t, Order, 30, orderQueries)
  mockCounts(t, PurchaseRequest, 40, requestQueries)
  const data = await getBuyerDashboard(userId)

  assert.deepEqual(data.orders, { total: 30, active: 31, completed: 32 })
  assert.deepEqual(data.purchaseRequests, {
    total: 40,
    open: 41,
    matched: 42,
    fulfilled: 43,
    cancelled: 44,
    expired: 45,
  })
  assert.ok(orderQueries.every((filter) => filter.buyer === userId))
  assert.ok(requestQueries.every((filter) => filter.buyer === userId))
  assert.deepEqual(orderQueries[1].status, {
    $in: ['pending', 'confirmed', 'processing', 'shipped', 'delivered'],
  })
})
