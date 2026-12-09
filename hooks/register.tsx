import type { Register, ThemeColors, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Snowy blue-gray by day, a moonlit night in dark mode.
const { theme, problems } = makeColors({
  label: 'Winter snow',
  roles: { accent: '#3d6fa8', danger: '#c0413a', success: '#3b7d5a', warning: '#b37a1c', pro: '#7b5ba8' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e6edf4',
        'surface-1': '#edf2f7',
        'surface-2': '#f4f7fa',
        'text-primary': '#16202c',
        'text-secondary': '#384657',
        'text-muted': '#526073',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0f1724',
        'surface-1': '#162030',
        'surface-2': '#1c283a',
        'surface-3': '#223045',
        'text-primary': '#e9eff6',
        'text-secondary': '#c2ccd9',
        'text-muted': '#97a4b6',
      },
    },
  },
})

const COLORS: ThemeColors = {
  ...theme,
  inputs: {
    light: { ...theme.inputs.light, 'bg-user-message': '#d8e3ee', 'text-user-message': '#16202c' },
    dark: { ...theme.inputs.dark, 'bg-user-message': '#24324a', 'text-user-message': '#e9eff6' },
  },
}

// The person's bubble with a cap of snow on top. 64 by 64, cut in nine:
// the top band (24) holds the snow and tiles sideways, so long bubbles get more lumps.
const BUBBLE = 'M0 22C0 16.5 4.5 12 10 12H54C59.5 12 64 16.5 64 22V54C64 59.5 59.5 64 54 64H10C4.5 64 0 59.5 0 54Z'
const SNOW_CAP =
  'M0 23C0 9 4 4 12 4L14 4C17 0 29 0 32 4C35 1.5 47 1.5 50 4L52 4C60 4 64 9 64 23' +
  'C63.5 17.5 60 16 56 16L50 16C47 16 46.5 21.5 43 21.5C39.5 21.5 39 16 36 16L33 16' +
  'C30 16 29.5 19 27 19C24.5 19 24 16 21 16L14 16L8 16C4 16 0.5 17.5 0 23Z'

const SNOWY_BUBBLE: ThemeMessageRule = {
  color: 'text-user-message',
  backgroundColor: 'bg-user-message',
  paddingTop: 26,
  paddingBottom: 12,
  paddingX: 16,
  shadow: { y: 2, blur: 8, color: '#0f1e3330' },
  fill: {
    vector: {
      viewBox: 64,
      slice: [24, 14, 14, 14],
      repeat: true,
      paths: [
        { d: BUBBLE, color: 'bg-user-message' },
        { d: SNOW_CAP, color: '#f7fafd' },
        { d: SNOW_CAP, color: 'border', strokeWidth: 1 },
      ],
    },
  },
}

// ---- the backdrop scene ----

function random(seed: number): () => number {
  let s = seed >>> 0

  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0

    return s / 4294967296
  }
}

const n1 = (n: number): string => n.toFixed(1)

// Three depths of flakes. Each flake has a twin 1000 units higher, and the layer
// slides down 1000 units per loop, so the loop has no seam. At rest (reduced
// motion) the flakes simply hang where the markup puts them.
function snowfall(): string {
  const rand = random(20261209)
  const layers = [
    { count: 40, r0: 1.4, r1: 2.3 },
    { count: 24, r0: 2.4, r1: 3.4 },
    { count: 10, r0: 3.6, r1: 5.0 },
  ]

  return layers
    .map((layer, li) => {
      const groups: string[][] = [[], [], []]

      for (let i = 0; i < layer.count; i++) {
        const x = n1(rand() * 1600)
        const y = rand() * 1000
        const r = n1(layer.r0 + rand() * (layer.r1 - layer.r0))

        groups[i % 3]?.push(`<circle cx="${x}" cy="${n1(y)}" r="${r}"/><circle cx="${x}" cy="${n1(y - 1000)}" r="${r}"/>`)
      }

      return `<g class="fall L${li}">${groups.map((g, gi) => `<g class="w${gi}">${g.join('')}</g>`).join('')}</g>`
    })
    .join('')
}

function pine(x: number, base: number, h: number): { tree: string; snow: string } {
  let tree = `M${n1(x - h * 0.04)} ${n1(base)}V${n1(base - h * 0.12)}H${n1(x + h * 0.04)}V${n1(base)}Z`
  let snow = ''

  for (let i = 0; i < 3; i++) {
    const apex = base - h + i * h * 0.25
    const bottom = apex + h * 0.42
    const hw = h * (0.16 + 0.07 * i)
    const tipY = apex + (bottom - apex) * 0.34
    const tipW = hw * 0.34

    tree += `M${n1(x)} ${n1(apex)}L${n1(x + hw)} ${n1(bottom)}H${n1(x - hw)}Z`
    snow += `M${n1(x)} ${n1(apex)}L${n1(x + tipW)} ${n1(tipY)}Q${n1(x)} ${n1(tipY - h * 0.04)} ${n1(x - tipW)} ${n1(tipY)}Z`
  }

  return { tree, snow }
}

function hillsAndDrift(): string {
  const pines = [
    pine(70, 905, 150),
    pine(150, 900, 112),
    pine(222, 904, 82),
    pine(1240, 912, 74),
    pine(1300, 906, 104),
  ]
  const rand = random(1225)
  let sparkles = ''

  for (let i = 0; i < 9; i++) {
    sparkles += `<circle class="tw t${i % 3}" cx="${n1(80 + rand() * 1440)}" cy="${n1(962 + rand() * 30)}" r="${n1(1.6 + rand() * 1.2)}"/>`
  }

  return (
    `<path class="hill" d="M0 905C180 870 320 880 480 900C640 920 760 880 940 885C1120 890 1240 915 1400 895C1500 882 1560 885 1600 890V1000H0Z"/>` +
    `<path class="pine" d="${pines.map(p => p.tree).join('')}"/>` +
    `<path class="psnow" d="${pines.map(p => p.snow).join('')}"/>` +
    `<path class="shade" d="M0 936C140 918 260 926 400 938C540 950 660 928 820 930C980 932 1100 952 1240 944C1380 936 1490 920 1600 928V1000H0Z"/>` +
    `<path class="snow" d="M0 952C120 934 260 940 380 950C520 962 640 944 800 946C960 948 1080 966 1220 958C1360 950 1480 936 1600 944V1000H0Z"/>` +
    sparkles
  )
}

const STYLE = [
  '.sky0{stop-color:#a9bdd2}.sky1{stop-color:#c7d5e3}.sky2{stop-color:#e1e9f1}',
  '.glow0{stop-color:#ffffff;stop-opacity:.75}.glow1{stop-color:#ffffff;stop-opacity:0}',
  '.moon{fill:#eef3f9;opacity:0}',
  '.flakes{fill:#ffffff}.flakes circle{stroke:#6f88a3;stroke-opacity:.55;stroke-width:1}',
  '.hill{fill:#d3dfea}.pine{fill:#7f97ae}.psnow{fill:#f4f8fb}.shade{fill:#dbe5ef}.snow{fill:#f8fbfd}',
  '.tw{fill:#ffffff;opacity:.2}',
  '@media (prefers-color-scheme: dark){',
  '.sky0{stop-color:#0b1628}.sky1{stop-color:#16263d}.sky2{stop-color:#223652}',
  '.glow0{stop-color:#c9d8ec;stop-opacity:.35}',
  '.moon{opacity:.9}',
  '.flakes{fill:#eef3fa}.flakes circle{stroke:none}',
  '.hill{fill:#22324a}.pine{fill:#15223a}.psnow{fill:#c3d0df}.shade{fill:#7f91aa}.snow{fill:#a9b9cd}',
  '}',
  '.fall{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}',
  '.L0{opacity:.7;animation-duration:46s}.L1{opacity:.85;animation-duration:31s}.L2{opacity:1;animation-duration:21s}',
  '@keyframes fall{from{transform:translateY(0)}to{transform:translateY(1000px)}}',
  '.w0,.w1,.w2{animation:sway 7s ease-in-out infinite alternate}',
  '.w1{animation-duration:9.5s;animation-delay:-3s}.w2{animation-duration:12s;animation-delay:-7s}',
  '.L2 .w0,.L2 .w1,.L2 .w2{animation-name:swaywide}',
  '@keyframes sway{from{transform:translateX(-10px)}to{transform:translateX(10px)}}',
  '@keyframes swaywide{from{transform:translateX(-22px)}to{transform:translateX(22px)}}',
  '.tw{animation:twinkle 5s ease-in-out infinite}.t1{animation-duration:6.5s;animation-delay:-2s}.t2{animation-duration:8s;animation-delay:-5s}',
  '@keyframes twinkle{0%,100%{opacity:.15}50%{opacity:.95}}',
].join('')

const SCENE =
  `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">` +
  `<style>${STYLE}</style>` +
  `<defs>` +
  `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sky0"/><stop offset="0.6" class="sky1"/><stop offset="1" class="sky2"/></linearGradient>` +
  `<radialGradient id="glow"><stop offset="0" class="glow0"/><stop offset="1" class="glow1"/></radialGradient>` +
  `</defs>` +
  `<rect width="100%" height="100%" fill="url(#sky)"/>` +
  `<svg width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMaxYMin meet">` +
  `<circle cx="1420" cy="150" r="170" fill="url(#glow)"/><circle class="moon" cx="1420" cy="150" r="34"/>` +
  `</svg>` +
  `<svg width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice">${hillsAndDrift()}</svg>` +
  `<svg width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><g class="flakes">${snowfall()}</g></svg>` +
  `</svg>`

// ---- snow piled on the message box ----
// In the desktop's Code tab a box can float from the cell beside the message box
// and stand on the box's top edge. Only Box and Text draw there, so the drift and
// Clawd are pixel art made of filled Boxes, measured in monospaced cells.

type Rect = { x: number; y: number; w: number; h: number; c: string }

const PILE_ROWS = 5 // the floating box's height, in rows
const PILE_SINK = 0.25 // how far it reaches below the message box's top edge, where it is cut
const PILE_MARGIN = 3 // columns of margin left over on the two sides together
const PILE_RIGHT = 1.2 // the cell starts about this far right of the box's right edge
const SNOW_WHITE = '#f3f7fb'
const SNOW_RIM = '#93a9c2'

// One pixel is half a column by a quarter row, about square in a monospaced cell.
const PX = 0.5
const PY = 0.25

// Clawd in a red knit hat, 16 pixels wide; (ox, oy) is pixel (0, 0) in cells.
// The pompom reaches 5 pixels above it and the feet 11 below.
function clawdPixels(ox: number, oy: number): Rect[] {
  const at = (x: number, y: number, w: number, h: number, c: string): Rect => ({
    x: ox + x * PX,
    y: oy + y * PY,
    w: w * PX,
    h: h * PY,
    c,
  })
  const orange = '#d77757'
  const red = '#c4413a'
  const cream = '#f1e6d3'
  const rib = '#d3c2a5'
  const eye = '#1d1a18'

  return [
    at(2, 4, 12, 5, orange),
    at(0, 5, 2, 2, orange),
    at(14, 5, 2, 2, orange),
    at(3, 9, 1, 2, orange),
    at(5, 9, 1, 2, orange),
    at(10, 9, 1, 2, orange),
    at(12, 9, 1, 2, orange),
    at(0, 4, 2, 1, SNOW_WHITE),
    at(14, 4, 2, 1, SNOW_WHITE),
    at(4, 5, 1, 2, eye),
    at(11, 5, 1, 2, eye),
    at(5, -3, 6, 1, red),
    at(4, -2, 8, 1, red),
    at(3, -1, 10, 3, red),
    at(3, 0, 10, 1, cream),
    at(1, 2, 14, 2, cream),
    ...[2.5, 4.5, 6.5, 8.5, 10.5, 12.5].map(x => at(x, 2, 0.5, 2, rib)),
    at(7, -5, 2, 2, cream),
    at(6.5, -4.5, 3, 1, cream),
  ]
}

// The drift along the top edge, `width` columns wide, with Clawd sitting in it
// near the right end. Every patch of snow gets a blue-gray rim behind it, so it
// reads on a light window as well as a dark one.
function snowPile(width: number): Rect[] {
  const rand = random(2026)
  const base = PILE_ROWS - 0.6
  const snow: Rect[] = [
    { x: 1.5, y: base, w: width - 3, h: PILE_ROWS - base, c: SNOW_WHITE },
    { x: 0.5, y: base + 0.22, w: 1.2, h: PILE_ROWS - base - 0.22, c: SNOW_WHITE },
    { x: width - 1.7, y: base + 0.22, w: 1.2, h: PILE_ROWS - base - 0.22, c: SNOW_WHITE },
  ]
  let x = 2

  while (x < width - 5) {
    const w = Math.min(2 + rand() * 4, width - 3 - x)
    const h = 0.1 + rand() * 0.18

    snow.push({ x, y: base - h, w, h: h + 0.02, c: SNOW_WHITE })
    if (w > 3) {
      snow.push({ x: x + 0.75, y: base - h - 0.1, w: w - 1.5, h: 0.12, c: SNOW_WHITE })
    }
    x += w + 0.5 + rand() * 3
  }

  const ox = width - 11
  const oy = PILE_ROWS - 0.2 - 11 * PY
  const lip: Rect[] = [
    { x: ox - 0.25, y: oy + 10 * PY, w: 8.5, h: PILE_ROWS - (oy + 10 * PY), c: SNOW_WHITE },
    { x: ox + 0.75, y: oy + 9.6 * PY, w: 6.5, h: 0.15, c: SNOW_WHITE },
  ]
  const rim = (r: Rect): Rect => ({ x: r.x - 0.12, y: r.y - 0.06, w: r.w + 0.24, h: r.h + 0.06, c: SNOW_RIM })

  return [...snow.map(rim), ...snow, ...clawdPixels(ox, oy), ...lip]
}

const SCENE_NAME = 'winter-snow'

const LOOK: ThemeSetArgs = {
  colors: COLORS,
  backdrop: { scene: SCENE_NAME, glass: { blur: 1, opacity: 0.22 } },
  style: { UserMessage: SNOWY_BUBBLE },
}

const LOOK_PLAIN: ThemeSetArgs = {
  colors: COLORS,
  backdrop: { scene: SCENE_NAME, glass: { blur: 1, opacity: 0.22 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.log(unpainted)
    }
    try {
      const set = await $.theme.set(LOOK)

      if (!set.isDrawn) {
        $.ui.log(set.reason)
      }
    } catch (error) {
      $.ui.log(String(error))
      await $.theme.set(LOOK_PLAIN)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    if (e.props.scene !== SCENE_NAME) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Light snow falling over snowy hills under a winter sky" isInteractive />
  })

  // Snow standing on the message box's top edge, with Clawd sitting in it.
  // The cell beside the box takes no room (width 0); the drift floats from it,
  // its right end at the box's right edge, its foot just under the box's top.
  //
  // The box is centered in the chat pane and stops growing on a wide window, so
  // its width is the pane's (`floatColumns`) less the free gutter on each side
  // (`maxColumns` is the one on the right) and a little margin.
  on('ui.render', { component: 'BesidePrompt' }, ($, e, next) => {
    if (e.surface !== 'desktop') {
      return next(e)
    }

    const gutter = Math.max(0, Math.floor(e.props.maxColumns))
    const width = Math.floor(e.props.floatColumns) - 2 * gutter - PILE_MARGIN

    if (width < 24) {
      return next(e)
    }

    const { Box } = $.ui.resolve(e)

    return (
      <Box width={0}>
        <Box position="absolute" anchor="above" bottom={-PILE_SINK} right={PILE_RIGHT} width={width} height={PILE_ROWS}>
          {snowPile(width).map(r => (
            <Box position="absolute" left={r.x} top={r.y} width={r.w} height={r.h} backgroundColor={r.c} />
          ))}
        </Box>
      </Box>
    )
  })
}
