import assert from 'node:assert/strict'
import test from 'node:test'
import {
  validateBuyerProfileUpdate,
  validateFarmerProfileUpdate,
} from '../src/utils/profileValidation.js'

test('accepts permitted farmer and buyer profile updates', () => {
  assert.deepEqual(
    validateFarmerProfileUpdate({ farmName: '  Green Farm  ', isOrganic: true }),
    { data: { farmName: 'Green Farm', isOrganic: true } },
  )
  assert.deepEqual(
    validateBuyerProfileUpdate({ preferredUnits: ['kg'], location: ' Chennai ' }),
    { data: { preferredUnits: ['kg'], location: 'Chennai' } },
  )
})

test('rejects protected, unknown, and invalid profile values', () => {
  assert.equal(validateFarmerProfileUpdate({ role: 'buyer' }).protectedField, true)
  assert.equal(validateBuyerProfileUpdate({ passwordHash: 'secret' }).protectedField, true)
  assert.match(validateFarmerProfileUpdate({ arbitrary: 'value' }).message, /not a permitted/)
  assert.match(validateBuyerProfileUpdate({ preferredUnits: ['invalid'] }).message, /unsupported/)
  assert.match(validateFarmerProfileUpdate({ isOrganic: 'yes' }).message, /boolean/)
})
