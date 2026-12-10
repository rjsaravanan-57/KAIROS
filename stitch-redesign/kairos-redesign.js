(() => {
  const body = document.body
  if (!body) return

  const sidebar = [...document.querySelectorAll('aside')].find((node) => node.querySelector('nav'))
  let navigation = sidebar

  if (sidebar) {
    sidebar.classList.add('kairos-glass-nav')
    const nav = sidebar.querySelector('nav')
    const label = nav?.getAttribute('aria-label') || 'KAIROS'
    sidebar.setAttribute('aria-label', `${label} - horizontal top navigation`)
    nav?.querySelectorAll('a').forEach((link) => link.classList.add('kairos-nav-link'))
  } else {
    navigation = [...document.querySelectorAll('header')].find((node) => node.querySelector('nav'))
      || document.querySelector('header')
    navigation?.classList.add('kairos-glass-nav')

    if (navigation && !navigation.querySelector('nav')) {
      const container = navigation.querySelector(':scope > div') || navigation
      const nav = document.createElement('nav')
      nav.setAttribute('aria-label', 'KAIROS primary navigation')
      const links = [
        ['../kairos_landing_page/code.html', 'Home'],
        ['../kairos_features/code.html', 'Features'],
        ['../kairos_market_insights/code.html', 'Market insights'],
        ['../kairos_about/code.html', 'About'],
      ]

      links.forEach(([href, label]) => {
        const link = document.createElement('a')
        link.href = href
        link.textContent = label
        nav.append(link)
      })

      const actions = container.querySelectorAll('a')
      if (actions.length > 1) container.insertBefore(nav, actions[actions.length - 1])
      else container.append(nav)
    }
  }

  const main = document.querySelector('main')
  if (main) {
    const shell = main.parentElement
    if (shell?.tagName === 'DIV') shell.classList.add('kairos-page-shell')

    main.querySelectorAll(':scope > section, :scope > article, :scope > div > section, :scope > div > article')
      .forEach((node, index) => {
        node.setAttribute('data-kairos-reveal', '')
        node.style.setProperty('--kairos-reveal-delay', `${Math.min(index % 4, 3) * 70}ms`)
      })

    main.querySelectorAll('img').forEach((image, index) => {
      if (!image.hasAttribute('loading')) image.setAttribute('loading', index < 2 ? 'eager' : 'lazy')
      image.setAttribute('decoding', 'async')
      image.setAttribute('data-kairos-image-reveal', '')
    })
  }

  const animated = document.querySelectorAll('[data-kairos-reveal], [data-kairos-image-reveal]')
  if (!('IntersectionObserver' in window)) {
    animated.forEach((node) => node.classList.add('kairos-visible'))
    return
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('kairos-visible')
      observer.unobserve(entry.target)
    })
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })

  animated.forEach((node) => observer.observe(node))
})()
