import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../store/authStore.jsx'
import { useDemoStore } from '../../store/demoStore.jsx'
import { useUi } from '../../store/uiStore.jsx'
import paddyField from '../../assets/paddy-field.png'
import {
  handleScreenChange,
  handleScreenClick,
  handleScreenInput,
  handleScreenSubmit,
  syncDemoScreen,
} from './screenInteractions.js'
import { resolveLegacyHtmlRoute } from './stitchRoutes.js'

const screenLoaders = import.meta.glob('../../../stitch-redesign/*/code.html', {
  query: '?raw',
  import: 'default',
})

const screenLoadersById = Object.fromEntries(
  Object.entries(screenLoaders).map(([path, load]) => [
    path.split('/').at(-2),
    load,
  ]),
)

function reducePhotoOverlayOpacity(body) {
  body.querySelectorAll('[style*="background-image"]').forEach((element) => {
    const backgroundImage = element.style.backgroundImage
    if (!backgroundImage || !/linear-gradient/i.test(backgroundImage) || !/url\(/i.test(backgroundImage)) return

    element.style.backgroundImage = backgroundImage.replace(/rgba\(([^)]+)\)/gi, (color) => {
      const channels = color.slice(color.indexOf('(') + 1, -1).split(',')
      if (channels.length !== 4) return color
      const opacity = Number(channels[3])
      if (!Number.isFinite(opacity) || opacity <= 0.65) return color
      channels[3] = ` ${Math.max(opacity - 0.07, 0.6).toFixed(2)}`
      return `rgba(${channels.join(',')})`
    })
  })
}

function extractScreen(source, replaceLucideIcons, screenId) {
  const parsed = new DOMParser().parseFromString(source, 'text/html')
  const body = parsed.body
  const area = body.getAttribute('data-kairos-area') || 'public'

  if (area === 'public' || area === 'auth') {
    const primaryHeader = [...body.children].find((element) => element.matches('header') && element.querySelector('nav'))
    primaryHeader?.remove()
  } else {
    body.querySelectorAll('aside').forEach((aside) => {
      if (aside.querySelector('nav')) aside.remove()
    })
    const workspaceHeader = [...body.querySelectorAll('header')].find((header) => header.classList.contains('bg-surface/90'))
    workspaceHeader?.classList.remove('bg-surface/90', 'border-b', 'border-border-subtle')
    workspaceHeader?.classList.add('kairos-glass-navbar', 'kairos-workspace-navbar')
  }

  if (screenId === 'kairos_landing_page') {
    const hero = body.querySelector('#home')
    if (hero) {
      hero.style.backgroundImage = `linear-gradient(90deg, rgba(255, 253, 245, 0.78) 0%, rgba(240, 247, 233, 0.62) 42%, rgba(255, 247, 221, 0.16) 72%, rgba(255, 247, 221, 0) 100%), url("${paddyField}")`
      hero.style.backgroundSize = 'cover'
      hero.style.backgroundPosition = 'center'
      const heroPhoto = hero.querySelector('img')
      if (heroPhoto) {
        heroPhoto.src = paddyField
        heroPhoto.alt = 'Green agricultural field with crops and a tractor'
        heroPhoto.style.objectFit = 'cover'
        heroPhoto.style.objectPosition = '60% center'
      }
    }
  }

  body.querySelectorAll('script').forEach((script) => script.remove())
  reducePhotoOverlayOpacity(body)
  replaceLucideIcons(body)

  const styles = [...parsed.head.querySelectorAll('style')]
    .map((style) => style.textContent)
    .filter(Boolean)
    .join('\n')
  const className = body.className
    .replace(/min-h-\[1024px\]/g, 'min-h-screen')
    .trim()

  return {
    area,
    className,
    markup: `${styles ? `<style>${styles}</style>` : ''}${body.innerHTML}`,
  }
}

export function StitchScreen({ screenId, title, areaOverride, discloseDemoData = false }) {
  const rootRef = useRef(null)
  const [loadedScreen, setLoadedScreen] = useState(null)
  const [loadFailure, setLoadFailure] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { loginWithDevelopmentSession } = useAuth()
  const { data, actions } = useDemoStore()
  const { notify } = useUi()
  const currentPath = `${location.pathname}${location.search}`
  const loader = screenLoadersById[screenId]
  const screen = loadedScreen?.id === screenId ? loadedScreen.content : null
  const loadError = loadFailure?.id === screenId ? loadFailure.error : null

  useEffect(() => {
    let active = true
    if (!loader) return () => { active = false }

    loader()
      .then(async (source) => {
        const { replaceLucideIcons } = await import('./stitchIcons.js')
        if (active) setLoadedScreen({ id: screenId, content: extractScreen(source, replaceLucideIcons, screenId) })
      })
      .catch((error) => {
        if (active) setLoadFailure({ id: screenId, error })
      })

    return () => { active = false }
  }, [loader, screenId])

  const handleClickCapture = useMemo(() => (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const handled = handleScreenClick(event, {
      actions,
      data,
      loginWithDevelopmentSession,
      navigate,
      notify,
      pathname: location.pathname,
      root: rootRef.current,
      screenId,
    })
    if (handled) {
      event.preventDefault()
      return
    }

    const anchor = event.target.closest?.('a[href]')
    if (!anchor || anchor.target === '_blank') return

    const href = anchor.getAttribute('href')
    if (href?.startsWith('/')) {
      event.preventDefault()
      if (href !== currentPath) navigate(href)
      return
    }

    const route = resolveLegacyHtmlRoute(href, screenId)
    if (!route) return

    event.preventDefault()
    if (route !== currentPath) navigate(route)
  }, [actions, currentPath, data, location.pathname, loginWithDevelopmentSession, navigate, notify, screenId])

  const handleInputCapture = useMemo(() => (event) => handleScreenInput(event, rootRef.current), [])
  const handleChangeCapture = useMemo(() => (event) => handleScreenChange(event, rootRef.current), [])

  useEffect(() => {
    if (!screen || !rootRef.current) return undefined

    const root = rootRef.current
    const body = document.body
    const previousAttributes = {
      redesign: body.getAttribute('data-kairos-redesign'),
      area: body.getAttribute('data-kairos-area'),
      screen: body.getAttribute('data-kairos-screen'),
    }
    body.setAttribute('data-kairos-redesign', 'v1')
    body.setAttribute('data-kairos-area', areaOverride || screen.area)
    body.setAttribute('data-kairos-screen', screenId)

    const main = root.querySelector('main')
    main?.querySelectorAll(':scope > section, :scope > article, :scope > div > section, :scope > div > article')
      .forEach((element, index) => {
        element.setAttribute('data-kairos-reveal', '')
        element.style.setProperty('--kairos-reveal-delay', `${Math.min(index % 4, 3) * 70}ms`)
      })

    root.querySelectorAll('img').forEach((image, index) => {
      if (!image.hasAttribute('loading')) image.setAttribute('loading', index < 2 ? 'eager' : 'lazy')
      image.setAttribute('decoding', 'async')
      image.setAttribute('data-kairos-image-reveal', '')
    })

    const animated = root.querySelectorAll('[data-kairos-reveal], [data-kairos-image-reveal], .reveal-section')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let observer
    if (reducedMotion || !('IntersectionObserver' in window)) {
      animated.forEach((element) => element.classList.add('kairos-visible', 'is-visible'))
    } else {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('kairos-visible', 'is-visible')
          observer.unobserve(entry.target)
        })
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
      animated.forEach((element) => observer.observe(element))
    }

    const counts = root.querySelectorAll('.count-up[data-target]')
    if (!reducedMotion) {
      counts.forEach((element) => {
        const target = Number.parseInt(element.getAttribute('data-target'), 10)
        if (!Number.isFinite(target)) return
        const start = performance.now()
        const animate = (now) => {
          const progress = Math.min((now - start) / 500, 1)
          element.textContent = String(Math.round(target * progress))
          if (progress < 1) window.requestAnimationFrame(animate)
        }
        window.requestAnimationFrame(animate)
      })
    }

    return () => {
      observer?.disconnect()
      if (previousAttributes.redesign === null) body.removeAttribute('data-kairos-redesign')
      else body.setAttribute('data-kairos-redesign', previousAttributes.redesign)
      if (previousAttributes.area === null) body.removeAttribute('data-kairos-area')
      else body.setAttribute('data-kairos-area', previousAttributes.area)
      if (previousAttributes.screen === null) body.removeAttribute('data-kairos-screen')
      else body.setAttribute('data-kairos-screen', previousAttributes.screen)
    }
  }, [areaOverride, screen, screenId])

  useEffect(() => {
    if (!screen || !rootRef.current) return
    syncDemoScreen(rootRef.current, screenId, data, location.search)
  }, [data, location.search, screen, screenId])

  useEffect(() => {
    const root = rootRef.current
    if (!root || !screen) return undefined

    const handleSubmit = (event) => handleScreenSubmit(event, {
      actions,
      data,
      loginWithDevelopmentSession,
      navigate,
      notify,
      pathname: location.pathname,
      root,
      screenId,
    })
    root.addEventListener('submit', handleSubmit, true)
    return () => root.removeEventListener('submit', handleSubmit, true)
  }, [actions, data, location.pathname, loginWithDevelopmentSession, navigate, notify, screen, screenId])

  if (!loader || loadError) {
    return <div className="mx-auto max-w-3xl p-8" role="alert">
      <h1 className="font-headline text-2xl font-bold text-text-primary">Unable to load this screen</h1>
      <p className="mt-2 text-sm text-text-secondary">{loadError?.message || `No copied Stitch screen exists for "${screenId}".`}</p>
    </div>
  }

  if (!screen) {
    return <div className="grid min-h-64 place-items-center text-sm text-text-secondary" role="status">Loading {title || 'KAIROS'}…</div>
  }

  return (
    <div
      ref={rootRef}
      className={`stitch-screen w-full overflow-x-clip ${screen.className}`}
      data-stitch-screen={screenId}
      onClickCapture={handleClickCapture}
      onInputCapture={handleInputCapture}
      onChangeCapture={handleChangeCapture}
    >
      {discloseDemoData && (
        <div className="mx-auto w-full max-w-[1440px] px-5 pt-4 md:px-8">
          <span className="inline-flex rounded-full border border-border-subtle bg-white/80 px-3 py-1.5 text-xs font-medium text-text-secondary">
            Illustrative demo data · not connected to live market services
          </span>
        </div>
      )}
      <div dangerouslySetInnerHTML={{ __html: screen.markup }} />
    </div>
  )
}
