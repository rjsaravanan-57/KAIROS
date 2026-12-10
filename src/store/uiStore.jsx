import { createContext, useContext, useState } from 'react'

const UiContext = createContext(null)

export function UiProvider({ children }) {
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  const notify = (message, tone = 'info') => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, message, tone }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 4000)
  }

  return (
    <UiContext.Provider
      value={{ mobileNavigationOpen, setMobileNavigationOpen, toasts, notify }}
    >
      {children}
    </UiContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export function useUi() {
  const context = useContext(UiContext)
  if (!context) throw new Error('useUi must be used within UiProvider')
  return context
}
