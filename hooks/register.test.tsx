import { expect, test } from 'claude-code/testing'

import { checkColors } from './make-colors.js'
import { problems, theme } from './register'

test('the look is set once, dark, and drawn on desktop and mobile', async ($, on) => {
  const sets: any[] = []
  on('theme.set', (_, e) => {
    sets.push(e)
    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(sets.length).toBe(1)
  expect(JSON.stringify(sets[0]).includes('"overrideColorScheme":"dark"')).toBe(true)

  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({
      plugin: 'silver-light',
      component: 'Backdrop',
      requestId: 'backdrop',
      surface,
      props: { scene: 'silver-light', plugin: 'silver-light', glass: false, overrideColorScheme: 'dark' },
    } as any)
    expect((await ui.find({ type: 'Svg' })) !== undefined).toBe(true)
    await ui.unmount()
  }
})

test('Desktop paints the colors, and every name is one it knows', () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  // The rest of the list is contrast notes, which still paint.
  expect(checkColors(theme).filter(line => !/ is [\d.]+:1 in /.test(line))).toEqual([])
})
