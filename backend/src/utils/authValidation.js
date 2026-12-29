export function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : ''
}

export function normalizePhone(value) {
  return typeof value === 'string'
    ? value.trim().replace(/[\s().-]/g, '')
    : ''
}

export function sanitizeString(value) {
  return typeof value === 'string' ? value.trim().replace(/\0/g, '') : value
}

export function validateRegistrationInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Registration data is required'
  }

  const name = sanitizeString(body.name)
  const email = normalizeEmail(body.email)
  const phone = normalizePhone(body.phone)
  const password = typeof body.password === 'string' ? body.password : ''
  const role = sanitizeString(body.role)

  if (!name || name.length < 2 || name.length > 120) {
    return 'Name must be between 2 and 120 characters'
  }
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'A valid email is required'
  }
  if (!/^\+?[1-9]\d{7,14}$/.test(phone)) {
    return 'A valid phone number is required'
  }
  if (password.length < 8 || password.length > 128) {
    return 'Password must be between 8 and 128 characters'
  }
  if (!['farmer', 'buyer'].includes(role)) {
    return 'Role must be either farmer or buyer'
  }

  if (role === 'farmer') {
    const profile = body.profile
    if (!profile || typeof profile !== 'object') {
      return 'Farmer profile information is required'
    }
    if (!sanitizeString(profile.farmName) || !sanitizeString(profile.location)
      || !sanitizeString(profile.district)) {
      return 'Farm name, location and district are required'
    }
  }

  if (role === 'buyer') {
    const profile = body.profile
    if (!profile || typeof profile !== 'object') {
      return 'Buyer profile information is required'
    }
    if (!sanitizeString(profile.businessName) || !sanitizeString(profile.location)
      || !sanitizeString(profile.buyerType)) {
      return 'Business name, location and buyer type are required'
    }
  }

  return null
}
