import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Every gray is measured from the picture: its darkest corner is the page, its light is the text and the accent.
export const { theme, problems } = makeColors({
  label: 'Silver light',
  only: 'dark',
  roles: { accent: '#b9b9c0', danger: '#d9716b', success: '#86b08c', warning: '#cfa566', pro: '#a79bc4' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1a1a1b',
        'surface-1': '#1f1f20',
        'surface-2': '#262627',
        'surface-3': '#2c2c2e',
        'text-primary': '#f3f3f4',
        'text-secondary': '#d2d2d5',
        'text-muted': '#b2b2b6',
      },
    },
  },
})

// The veil keeps words readable over the brightest part of the light, and no blur keeps the grain.
const LOOK: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'silver-light', glass: { blur: 0, tint: '#111112', opacity: 0.7 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'silver-light') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A soft curve of silver light on dark charcoal, with film grain" />
  })
}
