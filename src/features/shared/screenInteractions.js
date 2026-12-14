function getField(form, id) {
  return form.querySelector(`[id="${id}"]`)
}

function getValue(form, id) {
  const field = getField(form, id)
  return field?.value?.trim() ?? ''
}

function validateFields(form, ids) {
  for (const id of ids) {
    const field = getField(form, id)
    if (!field) continue
    field.required = true
    if (field.type === 'number') {
      if (!field.hasAttribute('min')) field.min = '0'
      field.setCustomValidity('')
      if (Number(field.value) <= 0) {
        field.setCustomValidity('Enter a value greater than zero.')
      }
    }
    if (!field.checkValidity()) {
      field.reportValidity()
      field.addEventListener('input', () => field.setCustomValidity(''), { once: true })
      return false
    }
  }
  return true
}

function validatePhone(field) {
  if (!field) return true
  field.required = true
  const digits = field.value.replace(/\D/g, '')
  if (digits.length >= 10) return true
  field.setCustomValidity('Enter a valid phone number with at least 10 digits.')
  field.reportValidity()
  field.addEventListener('input', () => field.setCustomValidity(''), { once: true })
  return false
}

function finishForm(event, form, context, message, action, route) {
  event.preventDefault()
  const button = form.querySelector('button[type="submit"]')
  const originalMarkup = button?.innerHTML
  const wasDisabled = button?.disabled ?? false

  if (button) {
    button.disabled = true
    button.setAttribute('aria-busy', 'true')
    button.textContent = 'Saving...'
  }

  window.setTimeout(() => {
    try {
      action()
      context.notify(message, 'success')
      if (route) context.navigate(route)
    } catch (error) {
      context.notify(error instanceof Error ? error.message : 'Unable to complete this demo action.', 'error')
    } finally {
      if (button?.isConnected) {
        button.innerHTML = originalMarkup
        button.disabled = wasDisabled
        button.removeAttribute('aria-busy')
      }
    }
  }, 160)
}

function routeForRole(role) {
  return `/${role}/dashboard`
}

function recordIdFromPath(pathname, pattern, fallbackId) {
  const id = pathname.match(pattern)?.[1]
  return id === 'demo-crop' || id === 'demo-listing' ? fallbackId : id
}

function parseRole(text) {
  const value = text.toLowerCase()
  if (value.includes('admin')) return 'admin'
  if (value.includes('buyer')) return 'buyer'
  if (value.includes('farmer')) return 'farmer'
  return null
}

function submitContactForm(event, context) {
  const form = context.root.querySelector('main form')
  if (!form) return true
  const fields = [...form.querySelectorAll('input:not([type="checkbox"]), select, textarea')]
  fields.forEach((field) => { field.required = true })
  if (!form.reportValidity()) return true

  const values = Object.fromEntries(fields.map((field) => [
    field.labels?.[0]?.textContent?.trim() || field.placeholder || field.name || 'field',
    field.value.trim(),
  ]))
  finishForm(event, form, context, 'Your message has been recorded in this demo.', () => {
    context.actions.addContactMessage(values)
    form.reset()
  })
  return true
}

function submitGrievanceForm(event, context) {
  const form = context.root.querySelector('main form')
  if (!form) return true
  if (!validateFields(form, ['grv-order', 'grv-type', 'grv-desc'])) return true
  const grievance = {
    orderId: getValue(form, 'grv-order').replace(/^#/, ''),
    category: getValue(form, 'grv-type'),
    description: getValue(form, 'grv-desc'),
    status: 'Submitted',
  }
  finishForm(event, form, context, 'Grievance submitted for review.', () => {
    context.actions.createGrievance(grievance)
    context.actions.addNotification({ title: 'Grievance submitted', message: `${grievance.category} for order ${grievance.orderId} was submitted for review.` })
    form.reset()
  })
  return true
}

function submitForm(event, context) {
  const { screenId, pathname, data, actions } = context
  const form = event.target
  let message
  let action
  let route

  if (screenId === 'kairos_contact_us') {
    return submitContactForm(event, context)
  } else if (screenId === 'kairos_add_new_crop') {
    if (!validateFields(form, ['crop-name', 'plot-name', 'acreage', 'expected-yield'])) return true
    message = 'Crop plot added to My Crops.'
    action = () => actions.createCrop({
      name: getValue(form, 'crop-name'),
      plot: getValue(form, 'plot-name'),
      region: data.preferences.mandi,
      acreage: Number(getValue(form, 'acreage')),
      expectedYield: Number(getValue(form, 'expected-yield')),
      quantity: Number(getValue(form, 'expected-yield')),
      price: 0,
      status: 'Growing',
      moisture: 'Not recorded',
    })
    route = '/farmer/crops'
  } else if (screenId === 'kairos_edit_crop') {
    if (!validateFields(form, ['edit-crop-name', 'edit-yield', 'edit-moisture'])) return true
    message = 'Crop details updated.'
    action = () => actions.updateCrop(recordIdFromPath(pathname, /\/farmer\/crops\/([^/]+)/, 'crop-sona'), {
      name: getValue(form, 'edit-crop-name'),
      expectedYield: Number(getValue(form, 'edit-yield')),
      status: getValue(form, 'edit-stage'),
      moisture: getValue(form, 'edit-moisture'),
    })
    route = '/farmer/crops'
  } else if (screenId === 'kairos_create_listing') {
    if (!validateFields(form, ['list-crop', 'list-qty', 'list-price', 'list-pickup'])) return true
    const selectedCrop = data.crops.find((crop) => crop.id === getValue(form, 'list-crop'))
    message = 'Listing published to My Listings.'
    action = () => actions.createListing({
      crop: selectedCrop?.name || getValue(form, 'list-crop'),
      grade: 'Grade A',
      quantity: Number(getValue(form, 'list-qty')),
      price: Number(getValue(form, 'list-price')),
      pickup: getValue(form, 'list-pickup'),
      buyerOffers: 0,
      status: 'Live',
    })
    route = '/farmer/listings'
  } else if (screenId === 'kairos_edit_listing') {
    if (!validateFields(form, ['el-qty', 'el-price'])) return true
    message = 'Listing changes saved.'
    action = () => actions.updateListing(recordIdFromPath(pathname, /\/farmer\/listings\/([^/]+)/, 'KRS-4082'), {
      quantity: Number(getValue(form, 'el-qty')),
      price: Number(getValue(form, 'el-price')),
    })
    route = '/farmer/listings'
  } else if (screenId === 'kairos_create_purchase_request') {
    if (!validateFields(form, ['rfq-crop', 'rfq-qty', 'rfq-price', 'rfq-loc'])) return true
    const selectedCrop = data.crops.find((crop) => crop.id === getValue(form, 'rfq-crop'))
    message = 'Purchase request published.'
    action = () => actions.createRequest({
      crop: selectedCrop?.name || getValue(form, 'rfq-crop'),
      quantity: Number(getValue(form, 'rfq-qty')),
      price: Number(getValue(form, 'rfq-price')),
      location: getValue(form, 'rfq-loc'),
      offers: 0,
      status: 'Open',
    })
    route = '/buyer/requests'
  } else if (screenId === 'kairos_grievances_complaints') {
    if (!validateFields(form, ['grv-order', 'grv-type', 'grv-desc'])) return true
    message = 'Grievance submitted for review.'
    action = () => actions.createGrievance({
      orderId: getValue(form, 'grv-order'),
      category: getValue(form, 'grv-type'),
      description: getValue(form, 'grv-desc'),
      status: 'Submitted',
    })
  } else if (screenId === 'kairos_advanced_crop_search') {
    if (!form.reportValidity()) return true
    event.preventDefault()
    const query = [getValue(form, 's-crop'), getValue(form, 's-state')]
      .filter(Boolean)
      .join(' ')
    context.navigate(`${pathname.startsWith('/buyer/') ? '/buyer/search' : '/farmer/market/search'}?q=${encodeURIComponent(query)}`)
    return true
  } else if (screenId === 'kairos_registration') {
    if (!validateFields(form, ['reg-name', 'reg-phone', 'reg-email', 'reg-district', 'reg-password', 'reg-terms'])) return true
    if (!validatePhone(getField(form, 'reg-phone'))) return true
    const password = getValue(form, 'reg-password')
    if (password.length < 8) {
      const field = getField(form, 'reg-password')
      field.setCustomValidity('Use at least 8 characters.')
      field.reportValidity()
      field.addEventListener('input', () => field.setCustomValidity(''), { once: true })
      return true
    }
    message = 'Account details saved for this demo. Choose a workspace to continue.'
    action = () => actions.saveRegistration({
      name: getValue(form, 'reg-name'),
      phone: getValue(form, 'reg-phone'),
      email: getValue(form, 'reg-email'),
      district: getValue(form, 'reg-district'),
    })
    route = '/auth/role-select'
  } else if (screenId === 'kairos_forgot_password' && pathname === '/auth/forgot-password') {
    if (!validateFields(form, ['reset-contact'])) return true
    const contact = getValue(form, 'reset-contact')
    const validContact = contact.includes('@')
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
      : contact.replace(/\D/g, '').length >= 10
    if (!validContact) {
      const field = getField(form, 'reset-contact')
      field.setCustomValidity('Enter a valid email address or phone number.')
      field.reportValidity()
      field.addEventListener('input', () => field.setCustomValidity(''), { once: true })
      return true
    }
    message = 'A demo verification code is ready. Continue to verification.'
    action = () => actions.saveRecoveryContact(contact)
    route = '/auth/verify-otp'
  } else if (screenId === 'kairos_otp_verification') {
    const digits = [...form.querySelectorAll('input[aria-label^="Digit"]')]
    if (digits.length !== 6 || digits.some((field) => !/^\d$/.test(field.value))) {
      digits[0]?.setCustomValidity('Enter all six digits of the demo verification code.')
      digits[0]?.reportValidity()
      digits[0]?.addEventListener('input', () => digits[0]?.setCustomValidity(''), { once: true })
      return true
    }
    event.preventDefault()
    if (data.authFlow.recoveryContact) {
      context.navigate('/auth/reset-password')
      return true
    }
    const role = data.authFlow.role || 'farmer'
    const profile = data.authFlow.registration
    context.loginWithDevelopmentSession(role, profile)
    context.notify('Demo verification complete. Your workspace is ready.', 'success')
    context.navigate(routeForRole(role))
    return true
  } else if (screenId === 'kairos_login') {
    if (!validateFields(form, ['login-identifier', 'login-password'])) return true
    const identifier = getValue(form, 'login-identifier')
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)
    const isPhone = identifier.replace(/\D/g, '').length >= 10
    if (!isEmail && !isPhone) {
      const field = getField(form, 'login-identifier')
      field.setCustomValidity('Enter a valid email address or phone number.')
      field.reportValidity()
      field.addEventListener('input', () => field.setCustomValidity(''), { once: true })
      return true
    }
    const role = data.authFlow.role || 'farmer'
    event.preventDefault()
    context.loginWithDevelopmentSession(role)
    context.navigate(routeForRole(role))
    context.notify('Demo sign-in complete.', 'success')
    return true
  } else {
    return false
  }

  finishForm(event, form, context, message, action, route)
  return true
}

function applyFilter(root, input) {
  const main = root.querySelector('main')
  if (!main) return
  const rawQuery = input instanceof HTMLSelectElement
    ? input.selectedOptions[0]?.textContent || ''
    : input.value
  const query = rawQuery.trim().toLowerCase()
  const items = [...main.querySelectorAll('tbody tr, article')]
    .filter((item) => !item.hasAttribute('data-demo-empty'))
  if (!items.length) return

  let matches = 0
  items.forEach((item) => {
    const visible = !query || item.textContent.toLowerCase().includes(query)
    item.hidden = !visible
    if (visible) matches += 1
  })

  let empty = main.querySelector('[data-demo-empty]')
  if (!matches && query) {
    if (!empty) {
      empty = document.createElement('p')
      empty.dataset.demoEmpty = 'true'
      empty.className = 'px-4 py-3 text-sm text-text-secondary'
      empty.setAttribute('role', 'status')
      main.append(empty)
    }
    empty.textContent = `No results match "${rawQuery.trim()}".`
  } else {
    empty?.remove()
  }
}

function setButtonComplete(button, label) {
  const text = button.querySelector('span')
  if (text) text.textContent = label
  else button.textContent = label
  button.disabled = true
  button.setAttribute('aria-disabled', 'true')
}

function exportTable(root, notify) {
  const table = root.querySelector('main table')
  if (!table) {
    notify('There is no table to export on this screen.', 'error')
    return
  }
  const rows = [...table.rows].map((row) => [...row.cells]
    .map((cell) => `"${cell.innerText.trim().replace(/"/g, '""')}"`)
    .join(','))
  const blob = new Blob([rows.join('\r\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${document.body.dataset.kairosScreen || 'kairos'}-demo.csv`
  link.click()
  URL.revokeObjectURL(url)
  notify('Demo report downloaded as CSV.', 'success')
}

export function handleScreenClick(event, context) {
  const element = event.target instanceof Element ? event.target : null
  const control = element?.closest('button, a')
  if (!control) return false
  const label = control.innerText.trim().replace(/\s+/g, ' ')
  const normalized = label.toLowerCase()
  const { actions, data, navigate, notify, root, screenId } = context

  if (screenId === 'kairos_role_selection' && control.matches('a')) {
    const role = parseRole(label)
    if (role) {
      actions.selectRole(role)
      navigate('/auth/verify-otp')
      return true
    }
  }

  if (screenId === 'kairos_otp_verification' && normalized.includes('resend')) {
    notify('A demo verification code has been resent.')
    return true
  }

  if (control.getAttribute('aria-label')?.toLowerCase().includes('notifications')) {
    const area = window.location.pathname.split('/')[1]
    if (['farmer', 'buyer', 'admin'].includes(area)) {
      navigate(`/${area}/notifications`)
      return true
    }
  }

  if (normalized.includes('export') || normalized.includes('download report')) {
    exportTable(root, notify)
    return true
  }

  if (screenId === 'kairos_farmer_dashboard' && normalized.includes('list crop')) {
    navigate('/farmer/crops/new')
    return true
  }

  if (screenId === 'kairos_buyer_dashboard' && (normalized.includes('new request') || normalized.includes('purchase request'))) {
    navigate('/buyer/requests/new')
    return true
  }

  if (screenId === 'kairos_admin_dashboard' && normalized.includes('review kyc')) {
    navigate('/admin/verification')
    return true
  }

  if (screenId === 'kairos_farmer_dashboard' && normalized.includes('compare') && normalized.includes('mandi')) {
    navigate('/farmer/market/compare')
    return true
  }

  if (screenId === 'kairos_buyer_dashboard' && normalized.includes('send offer')) {
    actions.updateNegotiation('KRS-4082', { status: 'Offer sent' })
    setButtonComplete(control, 'Offer Sent')
    notify('Offer sent in the demo marketplace.', 'success')
    return true
  }

  if (screenId === 'kairos_farmer_dashboard' && normalized === 'review') {
    navigate('/farmer/negotiations')
    return true
  }

  if ((screenId === 'kairos_negotiations' || screenId === 'kairos_buyer_negotiations') && normalized.startsWith('counter')) {
    actions.updateNegotiation('KRS-4082', { status: 'Counter offer sent', buyerBid: 3200 })
    actions.addNotification({ title: 'Counter-offer sent', message: 'A counter-offer was recorded for listing KRS-4082.' })
    setButtonComplete(control, 'Counter Offer Sent')
    notify('Counter-offer updated in the demo negotiation.', 'success')
    return true
  }

  if ((screenId === 'kairos_negotiations' || screenId === 'kairos_buyer_negotiations') && normalized.startsWith('accept')) {
    actions.updateNegotiation('KRS-4082', { status: 'Accepted' })
    actions.updateOrder('ORD-9012', { status: 'Confirmed' })
    actions.addNotification({ title: 'Offer accepted', message: 'The demo trade for listing KRS-4082 has been confirmed.' })
    notify('Offer accepted. The order details are ready.', 'success')
    navigate(context.pathname.startsWith('/buyer/') ? '/buyer/orders/ORD-9012' : '/farmer/orders/ORD-9012')
    return true
  }

  if (screenId === 'kairos_user_verification' && (normalized.includes('approve kyc') || normalized.includes('request docs'))) {
    const approved = normalized.includes('approve')
    const confirmed = window.confirm(approved ? 'Approve this demo verification?' : 'Request documents for this demo account?')
    if (!confirmed) return true
    actions.updateUser('user-murugan', { status: approved ? 'Verified' : 'Documents Requested' })
    actions.addNotification({
      title: approved ? 'Buyer verification approved' : 'Verification documents requested',
      message: `Sri Murugan Rice Millers: ${approved ? 'verified' : 'documents requested'} in the demo queue.`,
    })
    setButtonComplete(control, approved ? 'Approved' : 'Documents Requested')
    notify(approved ? 'KYC approved in the demo queue.' : 'Documents requested in the demo queue.', 'success')
    return true
  }

  if (screenId === 'kairos_complaint_details' && normalized.includes('release full escrow')) {
    if (!window.confirm('Release escrow for this demo case?')) return true
    const id = context.pathname.match(/\/admin\/complaints\/([^/]+)/)?.[1] || 'GRV-312'
    actions.updateGrievance(id, { status: 'Escrow Released' })
    actions.addNotification({ title: 'Grievance updated', message: 'Escrow was released for demo case GRV-312.' })
    setButtonComplete(control, 'Escrow Released')
    notify('Escrow status updated for this demo case.', 'success')
    return true
  }

  if (screenId === 'kairos_farmer_settings' && normalized.includes('save preferences')) {
    actions.savePreferences({
      language: root.querySelector('#lang-pref')?.value || data.preferences.language,
      mandi: root.querySelector('#mandi-pref')?.value || data.preferences.mandi,
    })
    notify('Preferences saved for this demo session.', 'success')
    return true
  }

  if (screenId === 'kairos_contact_us' && normalized.includes('send message')) {
    return submitContactForm(event, context)
  }

  if (screenId === 'kairos_grievances_complaints' && normalized.includes('submit to mandi admin')) {
    return submitGrievanceForm(event, context)
  }

  if (screenId === 'kairos_farmer_notifications' || screenId === 'kairos_buyer_notifications' || screenId === 'kairos_admin_notifications') {
    if (normalized.includes('mark all') || normalized.includes('mark as read')) {
      actions.markNotificationsRead()
      notify('Notifications marked as read.', 'success')
      return true
    }
  }

  if (control.matches('a[href^="/"]')) {
    event.preventDefault()
    navigate(control.getAttribute('href'))
    return true
  }

  return false
}

export function handleScreenSubmit(event, context) {
  const handled = submitForm(event, context)
  if (handled) event.preventDefault()
  return handled
}

export function handleScreenInput(event, root) {
  const input = event.target
  if (input instanceof HTMLInputElement && (input.type === 'search' || input.getAttribute('aria-label')?.toLowerCase().includes('search'))) {
    applyFilter(root, input)
  }
}

export function handleScreenChange(event, root) {
  const input = event.target
  const label = input instanceof HTMLSelectElement
    ? `${input.id} ${input.getAttribute('aria-label') || ''} ${input.labels?.[0]?.textContent || ''}`
    : ''
  if (input instanceof HTMLSelectElement && !input.closest('form') && /filter|status|grade|crop|region|district|category|date/i.test(label)) {
    applyFilter(root, input)
  }
}

function setCellText(cell, value) {
  const badge = cell.querySelector('span')
  if (badge) badge.textContent = value
  else cell.textContent = value
}

function appendTableRow(tbody, values, actionHref, actionLabel) {
  const template = tbody.querySelector('tr:not([data-demo-created])')
  if (!template) return
  const row = template.cloneNode(true)
  row.dataset.demoCreated = 'true'
  ;[...row.cells].forEach((cell, index) => {
    if (index === values.length - 1 && actionHref) {
      let link = cell.querySelector('a')
      if (!link) {
        link = document.createElement('a')
        link.className = 'text-primary font-label text-label-sm hover:underline'
        cell.append(link)
      }
      link.href = actionHref
      link.textContent = actionLabel
      return
    }
    if (values[index] !== undefined) setCellText(cell, values[index])
  })
  tbody.append(row)
}

function syncCropCards(root, crops) {
  const grid = [...root.querySelectorAll('main section.grid')]
    .find((section) => section.querySelector('article'))
  if (!grid) return
  grid.querySelectorAll('[data-demo-created]').forEach((item) => item.remove())
  const staticCards = [...grid.querySelectorAll('article')]
  const originalCrops = crops.filter((crop) => !crop.demoCreated)
  originalCrops.forEach((crop, index) => {
    const card = staticCards[index]
    if (!card) return
    const heading = card.querySelector('h3')
    if (heading) heading.textContent = crop.name
    const description = heading?.nextElementSibling
    if (description) description.textContent = `${crop.plot} • ${crop.region} (${crop.acreage} Acres)`
    const price = card.querySelector('.tabular-nums')
    if (price && crop.price) price.textContent = `₹${Number(crop.price).toLocaleString('en-IN')}`
    const metrics = card.querySelectorAll('.grid.grid-cols-2 p')
    if (metrics[0]) metrics[0].textContent = `${crop.expectedYield} Quintals`
    if (metrics[1]) metrics[1].textContent = crop.moisture
    const edit = [...card.querySelectorAll('a')].find((link) => link.textContent.trim() === 'Edit')
    if (edit) edit.href = `/farmer/crops/${crop.id}/edit`
  })

  crops.filter((crop) => crop.demoCreated).forEach((crop) => {
    const template = staticCards[0]
    if (!template) return
    const card = template.cloneNode(true)
    card.dataset.demoCreated = 'true'
    card.querySelector('h3').textContent = crop.name
    card.querySelector('h3').nextElementSibling.textContent = `${crop.plot} • ${crop.region} (${crop.acreage} Acres)`
    const price = card.querySelector('.tabular-nums')
    if (price) price.textContent = crop.price ? `₹${Number(crop.price).toLocaleString('en-IN')}` : 'Price pending'
    const metrics = card.querySelectorAll('.grid.grid-cols-2 p')
    if (metrics[0]) metrics[0].textContent = `${crop.expectedYield} Quintals`
    if (metrics[1]) metrics[1].textContent = crop.moisture
    const edit = [...card.querySelectorAll('a')].find((link) => link.textContent.trim() === 'Edit')
    if (edit) edit.href = `/farmer/crops/${crop.id}/edit`
    grid.append(card)
  })
}

function syncListingRows(root, listings) {
  const tbody = root.querySelector('main table tbody')
  if (!tbody) return
  tbody.querySelectorAll('[data-demo-created]').forEach((row) => row.remove())
  const staticRows = [...tbody.querySelectorAll('tr')]
  listings.filter((listing) => !listing.demoCreated).forEach((listing, index) => {
    const row = staticRows[index]
    if (!row) return
    const values = [
      `#${listing.id.replace(/^#/, '')}`,
      `${listing.crop} • ${listing.grade}`,
      `${listing.quantity} qtl`,
      `₹${Number(listing.price).toLocaleString('en-IN')} / qtl`,
      `${listing.buyerOffers} active bids`,
      listing.status,
    ]
    values.forEach((value, cellIndex) => setCellText(row.cells[cellIndex], value))
    const edit = [...row.querySelectorAll('a')].find((link) => link.textContent.trim() === 'Edit')
    if (edit) edit.href = `/farmer/listings/${listing.id}/edit`
  })
  listings.filter((listing) => listing.demoCreated).forEach((listing) => {
    appendTableRow(tbody, [
      `#${listing.id}`,
      `${listing.crop} • ${listing.grade}`,
      `${listing.quantity} qtl`,
      `₹${Number(listing.price).toLocaleString('en-IN')} / qtl`,
      `${listing.buyerOffers} active bids`,
      listing.status,
      '',
    ], `/farmer/listings/${listing.id}/edit`, 'Edit')
  })
}

function syncRequestRows(root, requests) {
  const tbody = root.querySelector('main table tbody')
  if (!tbody) return
  tbody.querySelectorAll('[data-demo-created]').forEach((row) => row.remove())
  const staticRows = [...tbody.querySelectorAll('tr')]
  requests.filter((request) => !request.demoCreated).forEach((request, index) => {
    const row = staticRows[index]
    if (!row) return
    const values = [
      `#${request.id.replace(/^#/, '')}`,
      request.crop,
      `${request.quantity} qtl`,
      `₹${Number(request.price).toLocaleString('en-IN')} / qtl`,
      `${request.offers} matching lots`,
    ]
    values.forEach((value, cellIndex) => setCellText(row.cells[cellIndex], value))
  })
  requests.filter((request) => request.demoCreated).forEach((request) => {
    appendTableRow(tbody, [
      `#${request.id}`,
      request.crop,
      `${request.quantity} qtl`,
      `₹${Number(request.price).toLocaleString('en-IN')} / qtl`,
      `${request.offers} matching lots`,
      '',
    ], '/buyer/negotiations', 'Review')
  })
}

function syncTableRows(root, records, valuesForRecord) {
  const tbody = root.querySelector('main table tbody')
  if (!tbody) return
  tbody.querySelectorAll('[data-demo-synced]').forEach((row) => row.remove())
  const staticRows = [...tbody.querySelectorAll('tr')]
  records.forEach((record, recordIndex) => {
    let row = staticRows[recordIndex]
    if (!row && staticRows[0]) {
      row = staticRows[0].cloneNode(true)
      row.dataset.demoSynced = 'true'
      tbody.append(row)
    }
    if (!row) return
    row.hidden = false
    valuesForRecord(record).forEach((value, cellIndex) => {
      if (row.cells[cellIndex]) setCellText(row.cells[cellIndex], value)
    })
  })
  staticRows.slice(records.length).forEach((row) => { row.hidden = true })
}

function syncAdminRecords(root, screenId, data) {
  if (screenId === 'kairos_user_management' || screenId === 'kairos_farmer_management' || screenId === 'kairos_buyer_management') {
    const role = screenId === 'kairos_farmer_management' ? 'Farmer' : screenId === 'kairos_buyer_management' ? 'Buyer' : null
    const users = data.users.filter((user) => !role || user.role === role)
    syncTableRows(root, users, (user) => [user.name, user.role, user.district, user.status])
  }

  if (screenId === 'kairos_listing_management') {
    syncTableRows(root, data.listings, (listing) => [
      `#${listing.id} ${listing.crop}`,
      'Rajesh Kumar',
      `${listing.quantity} qtl`,
      `₹${Number(listing.price).toLocaleString('en-IN')} / qtl`,
      listing.status,
    ])
  }

  if (screenId === 'kairos_order_management') {
    syncTableRows(root, data.orders, (order) => [
      `#${order.id}`,
      'Rajesh Kumar',
      'Ananya Agro Mills',
      `₹${Number(order.total).toLocaleString('en-IN')}`,
      order.status,
    ])
  }

  if (screenId === 'kairos_crop_management') {
    syncTableRows(root, data.crops, (crop) => [
      crop.name,
      crop.moisture,
      `${crop.region} APMC`,
      String(crop.quantity),
    ])
  }
}

function syncGrievances(root, screenId, pathname, grievances) {
  const demoRecords = grievances.filter((grievance) => grievance.demoCreated)
  const main = root.querySelector('main')
  if (!main) return

  if (screenId === 'kairos_grievances_complaints') {
    main.querySelectorAll('[data-demo-grievance]').forEach((item) => item.remove())
    demoRecords.forEach((grievance) => {
      const card = document.createElement('article')
      card.dataset.demoGrievance = 'true'
      card.className = 'rounded-lg border border-border-subtle bg-surface p-card'
      const heading = document.createElement('h2')
      heading.className = 'font-headline text-headline-card text-on-surface'
      heading.textContent = `#${grievance.id} · ${grievance.category}`
      const description = document.createElement('p')
      description.className = 'mt-2 text-sm leading-6 text-text-secondary'
      description.textContent = `${grievance.description} Status: ${grievance.status}.`
      card.append(heading, description)
      main.append(card)
    })
  }

  if (screenId === 'kairos_grievance_management') {
    main.querySelectorAll('[data-demo-grievance]').forEach((item) => item.remove())
    const records = grievances
    const template = main.querySelector('article')
    records.forEach((grievance, index) => {
      let card = index === 0 ? template : null
      if (!card && template) {
        card = template.cloneNode(true)
        card.dataset.demoGrievance = 'true'
        main.append(card)
      }
      if (!card) return
      const heading = card.querySelector('h2')
      if (heading) heading.textContent = `#${grievance.id} • ${grievance.category} (#${grievance.orderId})`
      const description = card.querySelector('p')
      if (description) description.textContent = `Filed by Kaveri Delta FPO • Status: ${grievance.status}`
      const link = card.querySelector('a')
      if (link) link.href = `/admin/complaints/${grievance.id}`
    })
  }

  if (screenId === 'kairos_complaint_details') {
    const id = pathname.match(/\/admin\/complaints\/([^/]+)/)?.[1] || 'GRV-312'
    const grievance = grievances.find((item) => item.id === id)
    if (!grievance) return
    const heading = root.querySelector('main h2')
    if (heading) heading.textContent = `#${grievance.id} • ${grievance.category} (#${grievance.orderId})`
    const description = root.querySelector('main section > p')
    if (description) description.textContent = `${grievance.description} Status: ${grievance.status}.`
  }
}

function syncOrderScreen(root, screenId, pathname, orders) {
  const routeId = pathname.match(/\/(?:farmer|buyer)\/(?:orders|logistics)\/([^/]+)/)?.[1]
  const order = orders.find((item) => item.id === routeId) || (routeId === 'demo' ? orders[0] : null)
  if (!order) return

  if (screenId === 'kairos_order_details' || screenId === 'kairos_buyer_order_details') {
    const fields = [...root.querySelectorAll('main section:first-of-type > div')]
    fields.forEach((field) => {
      const label = field.querySelector('span')?.textContent.trim().toLowerCase()
      const value = field.querySelector('p')
      if (!value) return
      if (label === 'commodity') value.textContent = order.crop
      if (label === 'payment' || label === 'escrow status') value.textContent = order.status
      if (label === 'quantity & rate' || label === 'contracted rate') {
        const unitPrice = order.quantity ? Math.round(order.total / order.quantity) : 0
        value.textContent = `${order.quantity} qtl × ₹${unitPrice.toLocaleString('en-IN')} = ₹${Number(order.total).toLocaleString('en-IN')}`
      }
    })
  }

  if (screenId === 'kairos_logistics_tracking' || screenId === 'kairos_delivery_tracking') {
    const status = root.querySelector('header span')
    if (status) status.textContent = `${status.textContent.split(' • Order:')[0]} • Order: ${order.status}`
  }
}

function syncNotifications(root, notifications) {
  const main = root.querySelector('main')
  if (!main) return
  main.querySelectorAll('[data-demo-notification]').forEach((item) => item.remove())

  const existingItems = [...main.querySelectorAll('article, li, tr')].filter((item) => !item.hasAttribute('data-demo-notification'))
  notifications.filter((notification) => !notification.demoCreated).forEach((notification, index) => {
    const item = existingItems[index]
    if (!item) return
    item.dataset.read = String(notification.read)
    item.classList.toggle('opacity-60', notification.read)
  })

  const template = existingItems[0]
  notifications.filter((notification) => notification.demoCreated).forEach((notification) => {
    if (!template) return
    const item = template.cloneNode(true)
    item.dataset.demoNotification = 'true'
    item.dataset.read = String(notification.read)
    item.classList.toggle('opacity-60', notification.read)
    const category = item.querySelector('span')
    if (category) category.textContent = 'Demo update'
    const heading = item.querySelector('h2')
    if (heading) heading.textContent = notification.title
    const description = item.querySelector('p')
    if (description) description.textContent = notification.message
    const link = item.querySelector('a')
    const area = window.location.pathname.split('/')[1]
    if (link) {
      link.href = area === 'admin'
        ? notification.title.toLowerCase().includes('grievance') ? '/admin/complaints' : '/admin/verification'
        : area === 'buyer' ? '/buyer/negotiations' : '/farmer/negotiations'
      link.textContent = 'Review update'
    }
    main.append(item)
  })
}

function syncTamilNaduDemoContent(root) {
  const replacements = [
    ['Sona Masoori Paddy', 'Arisi (Sona Masoori Rice)'],
    ['Erode Turmeric (Finger)', 'Manjal (Erode Finger Turmeric)'],
    ['Sharbati Wheat', 'Godhumai (Wheat)'],
    ['Black Gram (Urad)', 'Ulundu (Black Gram)'],
    ['Soybean JS-335', 'Cholam (Sorghum)'],
    ['Basmati Rice', 'Arisi (Rice)'],
    ['Rice (Basmati)', 'Arisi (Rice)'],
    ['Soybean', 'Cholam (Sorghum)'],
    ['Sehore, MP', 'Pollachi, TN'],
    ['Indore, MP', 'Dindigul, TN'],
    ['Karnal, HR', 'Tiruchirappalli, TN'],
    ['Rajkot, GJ', 'Madurai, TN'],
    ['Malwa FPO', 'Pollachi FPO'],
    ['Malwa Agro Collective', 'Pollachi Agro Collective'],
    ['Madhya Pradesh', 'Tamil Nadu (Western Districts)'],
    ['North Ridge', 'Pollachi'],
    ['Orathanadu', 'Thanjavur'],
    ['Cauvery Delta FPO', 'Kaveri Delta FPO'],
    ['Cauvery Delta', 'Thanjavur Delta'],
    ['Sehore', 'Pollachi'],
    ['Indore', 'Dindigul'],
    ['Karnal', 'Tiruchirappalli'],
    ['Rajkot', 'Madurai'],
    ['Malwa', 'Pollachi'],
    ['Wheat Price Trend', 'Godhumai (Wheat) Price Trend'],
    ['Wheat Price', 'Godhumai (Wheat) Price'],
    ['Cotton', 'Paruthi (Cotton)'],
  ]

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const textNodes = []
  while (walker.nextNode()) textNodes.push(walker.currentNode)

  textNodes.forEach((node) => {
    let text = node.textContent
    replacements.forEach(([from, to]) => {
      text = text.split(from).join(to)
    })
    if (text.trim() === 'Wheat') text = 'Godhumai (Wheat)'
    if (text.trim() === 'Paddy') text = 'Arisi (Rice)'
    node.textContent = text
  })
}

function syncEditForm(root, screenId, pathname, data) {
  const assign = (id, value) => {
    const field = root.querySelector(`#${id}`)
    if (field && value !== undefined) field.value = String(value)
  }

  if (screenId === 'kairos_edit_crop') {
    const id = recordIdFromPath(pathname, /\/farmer\/crops\/([^/]+)/, 'crop-sona')
    const crop = data.crops.find((item) => item.id === id)
    if (!crop) return
    assign('edit-crop-name', crop.name)
    assign('edit-yield', crop.expectedYield)
    assign('edit-moisture', crop.moisture)
    const stage = root.querySelector('#edit-stage')
    if (stage && [...stage.options].some((option) => option.value === crop.status || option.textContent.trim() === crop.status)) {
      stage.value = [...stage.options].find((option) => option.value === crop.status || option.textContent.trim() === crop.status).value
    }
  }

  if (screenId === 'kairos_edit_listing') {
    const id = recordIdFromPath(pathname, /\/farmer\/listings\/([^/]+)/, 'KRS-4082')
    const listing = data.listings.find((item) => item.id === id)
    if (!listing) return
    assign('el-qty', listing.quantity)
    assign('el-price', listing.price)
  }
}

function syncCropOptions(root, screenId, crops) {
  const fieldId = screenId === 'kairos_create_listing' ? 'list-crop' : screenId === 'kairos_create_purchase_request' ? 'rfq-crop' : null
  const select = fieldId ? root.querySelector(`#${fieldId}`) : null
  if (!select || !crops.length) return

  const currentText = select.selectedOptions[0]?.textContent || ''
  const selectedCrop = crops.find((crop) => currentText.includes(crop.name) || currentText.includes(crop.plot))
  select.replaceChildren(...crops.map((crop) => {
    const option = document.createElement('option')
    option.value = crop.id
    option.textContent = screenId === 'kairos_create_listing'
      ? `${crop.plot} — ${crop.name} (${crop.quantity} qtl)`
      : crop.name
    return option
  }))
  select.value = selectedCrop?.id || crops[0].id
}

export function syncDemoScreen(root, screenId, data, search) {
  if (screenId === 'kairos_my_crops') syncCropCards(root, data.crops)
  if (screenId === 'kairos_my_listings') syncListingRows(root, data.listings)
  if (screenId === 'kairos_purchase_requests') syncRequestRows(root, data.requests)
  if (screenId.endsWith('_notifications')) syncNotifications(root, data.notifications)
  syncAdminRecords(root, screenId, data)
  syncGrievances(root, screenId, window.location.pathname, data.grievances)
  syncOrderScreen(root, screenId, window.location.pathname, data.orders)
  syncCropOptions(root, screenId, data.crops)
  syncEditForm(root, screenId, window.location.pathname, data)
  syncTamilNaduDemoContent(root)

  const query = new URLSearchParams(search).get('q')
  if (query) {
    const searchInput = root.querySelector('input[type="search"], input[aria-label*="Search"]')
    if (searchInput) {
      searchInput.value = query
      applyFilter(root, searchInput)
    }
  }
}
