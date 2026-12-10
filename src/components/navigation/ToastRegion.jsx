import { useUi } from '../../store/uiStore.jsx'

export function ToastRegion() {
  const { toasts } = useUi()
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex w-[min(360px,calc(100%-32px))] flex-col gap-2" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`rounded-[10px] border px-4 py-3 text-sm shadow-lg ${toast.tone === 'error' ? 'border-earth-brown bg-white text-earth-brown' : 'border-border-subtle bg-surface text-text-primary'}`}>
          {toast.message}
        </div>
      ))}
    </div>
  )
}
