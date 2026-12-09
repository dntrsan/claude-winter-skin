import { expect, test } from 'claude-code/testing'

test('the snow pile floats above the message box on desktop', async $ => {
  const ui = await $.ui.mount({
    plugin: 'winter-snow',
    surface: 'desktop',
    component: 'BesidePrompt',
    props: { maxColumns: 0, floatRows: 12, floatColumns: 88, isWorking: false, view: {} },
  })

  expect(await ui.find({ type: 'Box' })).toBeDefined()
  await ui.unmount()
})

test('the terminal draws no pile', async $ => {
  const ui = await $.ui.mount({
    plugin: 'winter-snow',
    surface: 'terminal',
    component: 'BesidePrompt',
    props: { maxColumns: 0, floatRows: 12, floatColumns: 88, isWorking: false, view: {} },
  })

  expect(await ui.find({ type: 'Box' })).toBeUndefined()
  await ui.unmount()
})
