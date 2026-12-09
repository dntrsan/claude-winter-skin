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

test('a wide window keeps the pile to the centered message box', async $ => {
  const ui = await $.ui.mount({
    plugin: 'winter-snow',
    surface: 'desktop',
    component: 'BesidePrompt',
    props: { maxColumns: 30, floatColumns: 160, isWorking: false, floatRows: 12, view: {} },
  })
  const pile = await ui.find({ type: 'Box', props: { position: 'absolute', anchor: 'above' } } as never)

  expect(JSON.stringify(pile)).toContain('"width":97')
  await ui.unmount()
})
