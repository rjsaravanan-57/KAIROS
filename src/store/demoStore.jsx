import { createContext, useContext, useMemo, useState } from 'react'
import { createDemoData } from '../data/demoData.js'

const DemoContext = createContext(null)

function createId(prefix) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
}

export function DemoProvider({ children }) {
  const [data, setData] = useState(createDemoData)

  const actions = useMemo(() => {
    const addRecord = (collection, prefix, values) => {
      const record = { id: createId(prefix), ...values, demoCreated: true }
      setData((current) => ({ ...current, [collection]: [...current[collection], record] }))
      return record
    }

    const updateRecord = (collection, id, values) => {
      setData((current) => {
        const records = current[collection]
        if (!records.some((record) => record.id === id)) return current
        return {
          ...current,
          [collection]: records.map((record) => record.id === id ? { ...record, ...values } : record),
        }
      })
    }

    return {
      createCrop: (values) => addRecord('crops', 'crop', values),
      updateCrop: (id, values) => updateRecord('crops', id, values),
      createListing: (values) => addRecord('listings', 'KRS', values),
      updateListing: (id, values) => updateRecord('listings', id, values),
      createRequest: (values) => addRecord('requests', 'RFQ', values),
      updateRequest: (id, values) => updateRecord('requests', id, values),
      updateNegotiation: (id, values) => updateRecord('negotiations', id, values),
      updateOrder: (id, values) => updateRecord('orders', id, values),
      updateUser: (id, values) => updateRecord('users', id, values),
      createGrievance: (values) => addRecord('grievances', 'GRV', values),
      updateGrievance: (id, values) => updateRecord('grievances', id, values),
      addNotification: (values) => addRecord('notifications', 'notice', { read: false, ...values }),
      markNotificationsRead: () => setData((current) => ({
        ...current,
        notifications: current.notifications.map((notification) => ({ ...notification, read: true })),
      })),
      addContactMessage: (values) => addRecord('contactMessages', 'message', values),
      savePreferences: (values) => setData((current) => ({
        ...current,
        preferences: { ...current.preferences, ...values },
      })),
      saveRegistration: (values) => setData((current) => ({
        ...current,
        authFlow: { ...current.authFlow, registration: values, resetComplete: false },
      })),
      selectRole: (role) => setData((current) => ({
        ...current,
        authFlow: { ...current.authFlow, role },
      })),
      saveRecoveryContact: (recoveryContact) => setData((current) => ({
        ...current,
        authFlow: { ...current.authFlow, recoveryContact, resetComplete: false },
      })),
      completePasswordReset: () => setData((current) => ({
        ...current,
        authFlow: { ...current.authFlow, resetComplete: true },
      })),
    }
  }, [])

  const value = useMemo(() => ({ data, actions }), [actions, data])

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useDemoStore() {
  const context = useContext(DemoContext)
  if (!context) throw new Error('useDemoStore must be used within DemoProvider')
  return context
}
