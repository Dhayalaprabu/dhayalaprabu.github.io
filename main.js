const work = [
  [
    'Chennai Smart Navigator',
    'I’m helping Chennai Metro riders find their platform, change trains and choose the right exit.',
    'Java,Spring Boot,React',
    'In development',
    'I modelled stations as a graph, with travel time as the weight of each connection. I use a priority queue to find the fastest route.',
    'I tested disconnected stations, trips that start and end at the same station, and missing platform data. The planner only shows platform details it can verify.',
  ],
  [
    'DocQueue',
    'I’m building a virtual queue so patients can book a visit and track their place in line.',
    'Next.js,Supabase,PostgreSQL',
    'In development',
    'Patients and reception staff share the same queue. I’m building check-in screens that order visits by priority and appointment time.',
    'When two patients request the last slot, a PostgreSQL row lock lets one booking finish before the next checks availability. Row-level security limits who can read each record.',
  ],
  [
    'Context RAG',
    'I’m building a PDF assistant that looks up relevant passages before it answers a question.',
    'Python,LangChain,Chroma',
    'In development',
    'I split each PDF into passages and index them in Chroma. My Streamlit app sends the passages closest to the question to the language model.',
    'When an answer is missing, I want to tell whether the document left it out or the search missed it. That means checking the retrieved passages as well as the final answer.',
  ],
  [
    'GateEase',
    'I’m bringing QR visitor passes and maintenance requests into one app for residents and staff.',
    'FastAPI,React,Expo',
    'In development',
    'A resident creates a pass, a guard scans the QR code and the system records the visit. I designed the workflow to keep each community’s records separate.',
    'For maintenance, I’m connecting each request to the person assigned to it so residents can follow its progress through resolution.',
  ],
  [
    'CUDA Vision',
    'I’m designing a benchmark to compare CPU and GPU image processing across batches.',
    'C++,CUDA',
    'Course project',
    'I plan to split image filters into per-pixel operations so CUDA threads can work in parallel.',
    'I designed the benchmark to compare processing times and check that both versions produce matching images.',
    'CUDA-Vision-GPU-Accelerated-Image-Processing-and-Performance-Benchmarking',
  ],
  [
    'ToneTrace',
    'I use CUDA and cuFFT to find the strongest tone in noisy signals and check it against a NumPy reference.',
    'C++,CUDA',
    'Course project',
    'I converted a sequence of samples into a frequency spectrum. The highest peak tells me which frequency contributes the strongest component.',
    'I used a CPU implementation as a reference to check whether the GPU picked the same peak.',
    'ToneTrace-GPU-Accelerated-Dominant-Frequency-Detection',
  ],
  [
    'Health Digital Twin',
    'My team tested how changing lifestyle inputs affects a model’s risk predictions.',
    'Machine learning,Explainable AI',
    'Academic research',
    'We used public health data to study predictions across multiple diseases. We changed selected inputs and compared the new predictions with the original ones.',
    'These comparisons help explain which inputs affect the model. They can’t tell us what would happen to an individual who made the same change in real life.',
  ],
]
const $ = (s) => document.querySelector(s)
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const animate = (name, delay = 0) => `class="run" style="--motion:${name};--delay:-${delay}s"`
const rect = (x, y, w, h, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`
const path = (d) => `<path d="${d}"/>`
// A separate drawing for each world. Static until its card is visible.
const motifs = [
  `<g opacity=".38">${path('M5 105H53L126 32H214L285 103H355M20 36H65L147 118H236L320 34H351M22 85H339')}
  ${repeat(5, (i) => `<circle cx="${40 + i * 70}" cy="${i % 2 ? 48 : 105}" r="5"/>`)}</g>
  ${path('M12 93H348M16 99H344')}
  ${repeat(6, (i) => `<circle ${animate('pulse', 3 - 0.46 * i)} cx="${30 + i * 60}" cy="96" r="6" fill="currentColor"/>`)}
  <g ${animate('train')}><path d="M106 87V49Q106 39 117 39H224Q238 39 245 55L255 78Q258 87 246 87Z" fill="#0f2844"/>
  ${path('M106 74H251M216 40L225 68H250M161 38L150 24H194L185 38M118 78H243')}
  ${repeat(5, (i) => rect(115 + i * 20, 49, 15, 16, 2))}<path d="M229 50L237 62H244L238 50Z" fill="currentColor"/>
  <circle cx="127" cy="89" r="4"/><circle cx="223" cy="89" r="4"/></g>`,
  `<path d="M24 111H336M240 110V87H319V110M250 86V23H309V86M260 75Q279 53 299 75"/><circle cx="280" cy="49" r="10"/>
  ${repeat(3, (i) => `<g ${animate('token')}>${rect(33 + 63 * i, 42, 45, 53, 6)}<text x="${46 + 63 * i}" y="75" fill="currentColor" stroke="none" font-family="Mono">0${i + 1}</text></g>`)}`,
  `<path d="M50 112V21H115L139 46V112ZM115 21V46H139M66 55H109M66 71H121M66 87H112M217 30H315V95H278L259 112V95H217Z"/>
  ${repeat(5, (i) => `<g ${animate('fragment', i * 0.6)}>${rect(135, 38 + i * 11, 24, 4)}</g>`)}
  ${path('M240 52H291M240 66H280M240 80H298')}`,
  `<g>${rect(37, 23, 86, 91, 9)}${repeat(81, (i) => ((i * 17) % 13 < 6 ? `<rect fill="currentColor" x="${49 + (i % 9) * 7}" y="${37 + Math.floor(i / 9) * 7}" width="4" height="4"/>` : ''))}
  <path ${animate('scan')} d="M26 38H135" stroke-width="4"/></g>
  ${path('M148 113H336M168 113V57H193V113M315 113V70H327V113')}
  <g class="run" style="--motion:gate;transform-origin:left center">${rect(180, 59, 147, 11)}${repeat(10, (i) => path('M' + (188 + i * 14) + ' 69l8 -10'))}</g>`,
  `<path d="M32 27V10H61M300 10H328V27M32 109V125H61M300 125H328V109"/>
  ${repeat(108, (i) => `<g ${animate('pulse', ((i % 18) + Math.floor(i / 18)) * 0.15)} fill="currentColor" fill-opacity="${0.18 + (i % 8) * 0.09}">${rect(56 + (i % 18) * 14, 28 + Math.floor(i / 18) * 14, 10, 10, 1)}</g>`)}`,
  `<path d="M14 72H346M182 21V119" opacity=".5"/>
  ${path('M17 72' + repeat(148, (i) => 'L' + (18 + i) + ' ' + (72 + Math.sin(i / 5) * Math.cos(i / 32) * 35)))}
  ${repeat(32, (i) => `<path class="run" style="--motion:peak;transform-origin:bottom" stroke-width="3" d="M${198 + i * 4} 105v-${10 + 69 * Math.exp(-((i - 17) ** 2) / 5) + 12 * Math.sin(i) ** 2}"/>`)}`,
  `<path d="M33 52H96L114 34L135 75L154 14L170 63L190 43L221 52H325M47 106H313"/>
  <path d="M33 52H96L114 42L135 58L154 33L170 57L190 47L221 52H325" stroke-dasharray="4 5" opacity=".6"/>
  <circle cx="144" cy="106" r="8" fill="currentColor" ${animate('slide')}/>`,
]
const colors = ['#45ceff', '#ff9872', '#c698ff', '#46edbe', '#ffda49', '#ff76bf', '#bcf665']
const deep = ['#005aab', '#ad3510', '#6934bd', '#00674f', '#805500', '#a81265', '#407006']
const sections = [
  ['Finding a route', 'Handling missing data'],
  ['One shared queue', 'The last available slot'],
  ['Finding the right passage', 'When the answer is missing'],
  ['Visitor check-in', 'Maintenance requests'],
  ['Processing pixels in parallel', 'Checking the output'],
  ['From samples to a spectrum', 'Checking the peak'],
  ['Testing a “what if” question', 'What the results mean'],
]
const root = document.documentElement
const mode = $('#mode')
function updateMode() {
  const dark = root.dataset.theme === 'dark'
  mode.setAttribute('aria-pressed', String(dark))
  mode.title = dark ? 'Switch to light mode' : 'Switch to dark mode'
}
updateMode()
mode.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('portfolio-theme-v2', root.dataset.theme)
  } catch {}
  updateMode()
  if (!flat) orbit()
}
const projects = $('#projects'),
  stage = $('.stage'),
  panel = $('#panel'),
  markers = $('#markers'),
  dialog = $('dialog')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const count = work.length
const number = (n) => String(n).padStart(2, '0')
let dialogOrigin = 0,
  index = -1,
  start = 0,
  step = 0,
  target = 0,
  position = 0,
  velocity = 0,
  idle,
  frame,
  previous = 0
let flat = true,
  paused = false,
  inView = true
const clamp = (x, min = 0, max = 1) => Math.max(min, Math.min(max, x))
const problems = [
  'A route can get someone to the right station and still leave them unsure which platform or exit to take.',
  'A booked appointment alone doesn’t tell patients how many people are ahead of them.',
  'An answer can sound convincing even when the PDF doesn’t contain the information.',
  'Visitors, residents and guards need a clear way to confirm who is expected at the gate.',
  'A faster batch processor is only useful if the images it produces are accurate.',
  'A signal can contain many frequencies. I wanted to identify the strongest one and verify it independently.',
  'A risk score alone doesn’t show which lifestyle inputs influence a model’s prediction.',
]
const takeaways = [
  'The fastest route is only part of the answer. A rider still needs to know where to change trains and which exit to take.',
  'I learned to treat a booking as a database decision. Two people can see the same free slot before either confirms.',
  'When an answer looks wrong, I check the passages the search returned first. That tells me which part of the pipeline to fix.',
  'I found that issuing a pass and tracking a repair need different permissions, even when the same resident starts both.',
  'I want to check that the filters agree pixel by pixel before drawing conclusions from speed measurements.',
  'Comparing the peak against NumPy gave me a way to check the result independently of the GPU implementation.',
  'I learned to separate a change in the model’s prediction from evidence of a real health effect.',
]
const screenshots = ['metro', 'docqueue', 'rag']
const captions = [
  'Chennai Metro journey planner',
  'DocQueue sign-in screen',
  'Context RAG document workspace',
]
function preview(i) {
  if (i < 3)
    return `<figure><img src="${screenshots[i]}.png" alt="${captions[i]}"><figcaption>${captions[i]}</figcaption></figure>`
  if (i === 4 || i === 5) return '<section id="example"></section>'
  return ''
}
function content(i, details = false) {
  const [name, summary, tech, status, a, b, repo] = work[i]
  return `<div class="meta">${number(i + 1)} / ${number(count)} <small>${status}</small></div>
 ${details ? '<h2 id="title">' + name + '</h2>' : '<h3>' + name + '</h3>'}
 <p>${summary}</p><div class="tags">${tech
   .split(',')
   .map((t) => '<span>' + t + '</span>')
   .join('')}</div>
 ${details ? `<h3>Problem</h3><p>${problems[i]}</p><h3>Solution · ${sections[i][0]}</h3><p>${a}</p><h3>Technical challenge · ${sections[i][1]}</h3><p>${b}</p><h3>${i === 4 ? 'What I’ll test' : 'What I learned'}</h3><p>${takeaways[i]}</p>${preview(i)}` + (repo ? '<a href="https://github.com/Dhayalaprabu/' + repo + '">View on GitHub →</a>' : '') : `<button class="btn primary" data-open="${i}" aria-haspopup="dialog" aria-label="View project — ${name}">View project</button>`}`
}
function show(i) {
  if (index === i) return
  stage.style.setProperty('--light', colors[i])
  stage.style.setProperty('--deep', deep[i])
  index = i
  $('output').textContent = number(i + 1) + ' / ' + number(count)
  $('#prev').disabled = !i
  $('#next').disabled = i === count - 1
  for (const [n, card] of [...panel.children].entries()) {
    const focus = card.contains(document.activeElement)
    card.inert = n !== i
    if (focus && n !== i) {
      panel.children[i].inert = false
      panel.children[i].querySelector('button').focus({ preventScroll: true })
    }
  }
  for (const [j, b] of [...markers.children].entries()) {
    if (j === i) b.setAttribute('aria-current', 'step')
    else b.removeAttribute('aria-current')
  }
}
// Rotating shells with travelling ripples. Project near and far particles at different sizes.
function particleCore(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const palette = colors.map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)))
  const shadows = deep.map((c) => [1, 3, 5].map((j) => parseInt(c.slice(j, j + 2), 16)))
  const points = Array.from({ length: 3700 }, (_, i) => {
    const y = 1 - 2 * ((i * 0.61803398875) % 1)
    const a = i * 1.61803399
    return [
      Math.sqrt(1 - y * y),
      y,
      a,
      i % 8 === 0 ? 0.18 + 0.78 * Math.random() : 0.95 + 0.08 * Math.random(),
    ]
  })
  let ax = 0,
    ay = 0,
    px = 0,
    py = 0
  stage.addEventListener('pointermove', (e) => {
    if (flat || e.pointerType !== 'mouse' || root.dataset.theme !== 'light') return
    const box = canvas.getBoundingClientRect()
    const x = (e.clientX - box.left - box.width / 2) / r,
      y = (e.clientY - box.top - box.height / 2) / r
    const pull = Math.max(0, 1 - Math.hypot(x, y) / 2.3)
    ax = x * pull
    ay = y * pull
  })
  stage.onpointerleave = () => {
    ax = ay = 0
  }
  let w,
    h,
    r,
    time = 0,
    budget = 1,
    slow = 0
  function resize() {
    w = stage.clientWidth
    h = canvas.clientHeight
    const stageHeight = stage.clientHeight
    const dpr = Math.min(1.5, devicePixelRatio)
    canvas.width = canvas.clientWidth * dpr
    canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, canvas.width / 2, canvas.height / 2)
    r = Math.min(w * 0.084, stageHeight * 0.158, 166)
    if (w <= 980) r = Math.min(w * 0.117, h * 0.36)
  }
  function paint(dt, pos) {
    time += dt
    // Adapt density instead of dropping animation frames on slow devices.
    slow = slow * 0.92 + 0.08 * dt
    if (slow > 0.028) budget = Math.max(0.32, budget - 0.035)
    else if (slow < 0.021) budget = Math.min(1, budget + 0.015)
    const i = Math.floor(pos),
      next = palette[Math.min(i + 1, count - 1)]
    const tint = palette[i].map((v, k) => Math.round(v + (next[k] - v) * (pos - i))).join(',')
    const hue = (a) => 'rgba(' + tint + ',' + a + ')'
    const turn = time * 0.31 - pos * 1.98
    const band = w > 980 ? w * 0.27 : w * 0.5
    ctx.clearRect(-band, -h / 2, 2 * band, h)
    ctx.globalCompositeOperation = 'lighter'
    function glow(x, y, size, strength) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, size)
      g.addColorStop(0, hue(strength))
      g.addColorStop(0.42, hue(strength * 0.4))
      g.addColorStop(1, hue(0))
      ctx.fillStyle = g
      ctx.fillRect(x - size, y - size, size * 2, size * 2)
    }
    if (root.dataset.theme === 'light') {
      const radius = r * 0.97,
        tau = Math.PI * 2,
        t = time * 0.7 - pos * 2
      const nextShadow = shadows[Math.min(i + 1, count - 1)]
      const rgb = shadows[i].map((v, k) => Math.round(v + (nextShadow[k] - v) * (pos - i))).join(',')
      const ink = (a) => 'rgba(' + rgb + ',' + a + ')'
      px += (ax - px) * (1 - Math.exp(-dt * 6))
      py += (ay - py) * (1 - Math.exp(-dt * 6))
      ctx.save()
      ctx.globalCompositeOperation = 'source-over'
      ctx.scale(radius, radius)
      function wash(x, y, size, stops) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, size)
        stops.forEach(([p, c]) => g.addColorStop(p, c))
        ctx.fillStyle = g
        ctx.fillRect(x - size, y - size, size * 2, size * 2)
      }
      ctx.save()
      ctx.scale(1, 0.14)
      wash(0.07, 7.4, 1.01, [
        [0, ink(0.29)],
        [0.54, hue(0.26)],
        [1, hue(0)],
      ])
      ctx.restore()
      for (let k = 0; k < 2; k++) {
        ctx.save()
        ctx.rotate(-0.38 + 0.55 * k + 0.11 * Math.sin(t * 0.5))
        ctx.beginPath()
        ctx.ellipse(0, 0, 1.42, 0.42, 0, 0, tau)
        ctx.strokeStyle = ink(0.26)
        ctx.lineWidth = 0.007
        ctx.stroke()
        let a = t * (k ? -0.68 : 0.7) + k * 2.7
        ctx.fillStyle = ink(0.82)
        ctx.beginPath()
        ctx.arc(1.42 * Math.cos(a), 0.42 * Math.sin(a), 0.032, 0, tau)
        ctx.fill()
        ctx.restore()
      }
      ctx.translate(px * 0.055, py * 0.055)
      ctx.rotate(0.12 * px)
      ctx.scale(1 + 0.06 * px, 1 - 0.05 * px)
      ctx.beginPath()
      ctx.arc(0, 0, 1, 0, tau)
      ctx.clip()
      wash(0, 0, 1, [
        [0, '#ffffffef'],
        [0.68, '#eff7ff'],
        [0.88, hue(0.72)],
        [0.955, ink(0.64)],
        [1, '#fff'],
      ])
      for (let k = 0; k < 5; k++) {
        const y = 0.02 + 0.085 * k + 0.18 * Math.sin(t + k * 1.23) + py * 0.21
        const swell = 0.62 * Math.cos(t * 0.87 + k * 1.14) + px * 0.26
        ctx.beginPath()
        ctx.moveTo(-1.1, y)
        ctx.bezierCurveTo(-0.46, y - 1.16 + swell, 0.28, y + 1.06 - swell, 1.1, y - 0.35)
        ctx.lineTo(1.1, 1.1)
        ctx.lineTo(-1.1, 1.1)
        ctx.closePath()
        const g = ctx.createLinearGradient(-0.74, y - 0.35, 0.64, y + 0.6)
        ;[hue(0.82), '#ffffff9e', hue(0.92), ink(0.74), hue(0.58)].forEach((c, j) => g.addColorStop(j / 4, c))
        ctx.fillStyle = g
        ctx.fill()
        ctx.strokeStyle = '#ffffffad'
        ctx.lineWidth = 0.009
        ctx.stroke()
      }
      wash(0, 0, 1, [
        [0, '#ffffff00'],
        [0.65, '#ffffff00'],
        [0.84, '#ffffff65'],
        [0.91, ink(0.32)],
        [0.946, '#fdbaff77'],
        [0.966, '#c1ffffae'],
        [0.986, 'white'],
        [1, ink(0.4)],
      ])
      ctx.rotate(-0.48 + px * 0.26)
      ctx.scale(1, 0.4)
      wash(0, -1.74, 0.59, [
        [0, 'white'],
        [0.54, '#ffffffc2'],
        [1, '#ffffff00'],
      ])
      ctx.scale(1, 2.5)
      ctx.lineCap = 'round'
      for (const [rad, a, b, width] of [
        [0.84, 4.02, 4.85, 0.045],
        [0.84, 4.98, 5.15, 0.024],
        [0.87, 0.67, 1.7, 0.03],
        [0.94, 2, 3, 0.012],
      ]) {
        ctx.beginPath()
        ctx.arc(0, 0, rad, a, b)
        ctx.strokeStyle = '#ffffffdc'
        ctx.lineWidth = width
        ctx.stroke()
      }
      ctx.restore()
      return
    }
    glow(0, 0, r * 2.3, 0.29)
    glow(0, 0, r * 0.43, 0.66)
    // Curved filaments connect the core to the project glass.
    for (let j = 0; j < 10; j++) {
      const sign = j % 2 ? 1 : -1
      const angle = turn + j * 1.33
      const end = w * (w > 980 ? 0.195 : 0.48)
      const rise = r * Math.sin(angle) * 0.87
      const g = ctx.createLinearGradient(0, 0, sign * end, 0)
      g.addColorStop(0, hue(0))
      g.addColorStop(0.54, hue(0.17))
      g.addColorStop(1, hue(0))
      ctx.strokeStyle = g
      ctx.lineWidth = 0.85
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.bezierCurveTo(sign * r * 0.92, rise * 2.25, sign * end * 0.72, -rise, sign * end, rise * 0.5)
      ctx.stroke()
    }
    for (let j = 0; j < 3; j++) {
      ctx.save()
      ctx.rotate(-0.42 + 0.32 * j + 0.19 * Math.sin(turn * 0.7 + j))
      const rx = r * (1.29 + j * 0.14),
        ry = r * (0.27 + j * 0.18)
      ctx.beginPath()
      ctx.ellipse(0, 0, rx, ry, 0, 0, 2 * Math.PI)
      ctx.lineWidth = 0.8
      ctx.strokeStyle = hue(0.32)
      ctx.stroke()
      const a = turn * (j + 1) + j * 2
      const x = rx * Math.cos(a),
        y = ry * Math.sin(a)
      glow(x, y, 7, 0.85)
      ctx.fillStyle = '#efffff'
      ctx.fillRect(x - 1, y - 1, 2, 2)
      ctx.restore()
    }
    const n = Math.floor((w < 761 ? 1150 : points.length) * budget)
    const inks = [hue(0.25), hue(0.56), hue(0.92), '#d9f5ff']
    for (let k = 0; k < n; k++) {
      const [latitude, y, theta, shell] = points[k]
      const a = theta + turn + 0.33 * Math.sin(y * 7 + time * 0.6)
      const radius =
        r * shell * (1 + 0.075 * Math.sin(3 * theta + time + 6 * y) + 0.045 * Math.cos(y * 12 - time))
      const z = latitude * Math.sin(a)
      const f = radius / (1 - z * 0.12)
      const x = latitude * Math.cos(a) * f,
        py = y * f
      const size = (0.6 + 0.65 * (z + 1)) * (w < 761 ? 0.65 : 1)
      ctx.fillStyle = inks[k % 29 === 0 ? 3 : z < -0.18 ? 0 : z < 0.48 ? 1 : 2]
      ctx.fillRect(0.93 * x + 0.367 * py, 0.367 * x - 0.93 * py, size, size)
    }
  }
  return { resize, paint }
}
const cv = $('#cv')
const core = particleCore($('#core'))

function initMode(fallback) {
  flat = fallback
  $('#spiral').disabled = !!forced()
  $('#spiral').setAttribute('aria-pressed', String(!flat))
  $('#grid').setAttribute('aria-pressed', String(flat))
  clearTimeout(idle)
  document.body.classList.toggle('flat', flat)
  index = -1
  {
    panel.style.cssText = ''
    panel.innerHTML = work
      .map(
        (_, i) =>
          `<article style="--accent:${colors[i]};--deep:${deep[i]}"><div class="info">${content(i)}</div><div class="art" aria-hidden="true">${flat && i < 3 ? `<img class="screen" loading="lazy" src="${screenshots[i]}.png" alt="">` : `<svg viewBox="0 0 360 134">${motifs[i]}</svg>`}</div></article>`,
      )
      .join('')
  }
  if (!flat) {
    show(0)
    orbit()
  }
  layout()
}
function layout() {
  step = Math.round(stage.clientHeight * 0.72)
  projects.style.setProperty('--distance', step * (count - 1) + 'px')
  start = projects.getBoundingClientRect().top + scrollY - $('header').offsetHeight

  if (!flat) {
    core?.resize()
    orbit()
  }
  scrollUpdate()
}
function jump(i) {
  if (flat || i < 0 || i >= count) return
  clearTimeout(idle)
  scrollTo({ top: start + step * i, behavior: 'instant' })
  target = i
  wake()
}
let navigating = false,
  navTimer
function scrollUpdate() {
  $('#reading').style.transform =
    'scaleX(' + clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) + ')'
  if (navigating) {
    highlight()
    return
  }
  const dy = scrollY - start
  inView = dy > -innerHeight && dy < projects.offsetHeight
  highlight()
  const inside = dy >= -12 && dy < projects.offsetHeight - innerHeight * 0.46
  document.body.classList.toggle('immersed', inside)
  clearTimeout(idle)
  if (flat) return
  target = clamp(dy / step, 0, count - 1)
  if (dy > 0 && dy < step * (count - 1))
    idle = setTimeout(() => {
      const top = start + step * Math.round(target)
      if (!flat && !dialog.open && Math.abs(top - scrollY) > 2) scrollTo({ top, behavior: 'smooth' })
    }, 120)
  wake()
}
function wake() {
  if (!flat && inView && !paused && !document.hidden && !dialog.open && !cv.open && !frame)
    frame = requestAnimationFrame(draw)
}
function draw(t) {
  frame = 0
  if (flat || !inView || paused || document.hidden || cv.open || dialog.open) return
  const dt = clamp((t - previous) / 1000, 0.001, 0.065)
  previous = t
  // Closed-form critical damping for a variable time step.
  const omega = 13,
    e = position - target,
    k = velocity + omega * e,
    d = Math.exp(-omega * dt)
  position = clamp(target + (e + k * dt) * d, 0, count - 1)
  velocity = (velocity - omega * k * dt) * d
  if (Math.abs(e) + Math.abs(velocity) < 0.00015) {
    position = target
    velocity = 0
  }
  show(Math.round(position))
  if (e !== 0 || velocity !== 0) orbit()
  core?.paint(dt, position)
  if (core || position !== target) wake()
}
// Project each screen along a helix. Compress the far side and turn the glass toward the viewer.
function orbit() {
  const small = innerWidth <= 760,
    height = stage.clientHeight
  for (const [n, card] of [...panel.children].entries()) {
    const d = n - position,
      distance = Math.abs(d)
    card.hidden = distance > 2.65
    if (card.hidden) continue
    const galaxy = root.dataset.theme === 'dark'
    const angle = d * (galaxy ? 2.38 : 1.98),
      depth = (1 - Math.cos(angle)) / 2
    const x = Math.sin(angle) * innerWidth * (small ? 0.49 : 0.45)
    const y = height * (d * (small ? 0.32 : 0.21) + Math.sin(angle * 1.5) * 0.115)
    const z = -depth * 680 - distance * 94
    const yaw = -Math.sin(angle) * (galaxy ? 62 : 49)
    card.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) perspective(1150px) translateZ(${z}px) rotateY(${yaw}deg) rotateX(${-d * 5}deg)`
    const fade = clamp(1 - distance / (galaxy ? 1.72 : 1.24))
    card.style.opacity = fade * fade * (3 - 2 * fade)
    card.style.zIndex = 15 - Math.round(distance * 5)
  }
}
$('#prev').onclick = () => jump(index - 1)
$('#next').onclick = () => jump(index + 1)
markers.innerHTML = work
  .map(
    ([name], i) =>
      `<button aria-label="${number(i + 1)} · ${name}" data-go="${i}"><b>${number(i + 1)}</b> ${name}</button>`,
  )
  .join('')
$('#links').append($('.social').cloneNode(true))
document.addEventListener('click', (e) => {
  const b = e.target.closest('button'),
    a = e.target.closest('a[href^="#"]')
  if (a) {
    e.preventDefault()
    clearTimeout(idle)
    if (a.matches('.laptop') && !reduced.matches && !a.dataset.fired) {
      a.dataset.fired = 'true'
      const code = document.createElement('code')
      code.textContent = '> run projects()'
      code.setAttribute('aria-hidden', 'true')
      a.append(code)
      const from = scrollY
      setTimeout(() => {
        code.remove()
        if (Math.abs(scrollY - from) < 5) a.click()
        delete a.dataset.fired
      }, 540)
      return
    }
    const el = $(a.hash)
    if (a.hash === '#projects' && !flat) {
      target = position = velocity = 0
      show(0)
      orbit()
    }
    history.pushState(null, '', a.hash)
    const smooth = !reduced.matches && Math.abs(el.getBoundingClientRect().top) < innerHeight * 2
    const finish = () => {
      navigating = false
      clearTimeout(navTimer)
      removeEventListener('scrollend', finish)
      scrollUpdate()
      layout()
    }
    if (smooth) {
      navigating = true
      addEventListener('scrollend', finish, { once: true })
      navTimer = setTimeout(finish, 1000)
    }
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' })
    el.tabIndex = -1
    el.focus({ preventScroll: true })
  }
  if (b?.dataset.go != null) jump(+b.dataset.go)
  if (b?.dataset.open != null) {
    const i = +b.dataset.open
    dialog.style.setProperty('--deep', deep[i])
    dialog.style.setProperty('--accent', colors[i])
    $('#detail').innerHTML = '<div class="copy">' + content(i, true) + '</div>'
    if (i === 4 || i === 5) demo(i)
    dialogOrigin = b.closest('.skills') ? scrollY : start + i * step
    dialog.showModal()
    dialog.scrollTop = 0
  } else if (e.target === dialog || b?.id === 'close') dialog.close()
})
dialog.onclose = () => {
  if (!flat) scrollTo({ top: dialogOrigin, behavior: 'instant' })
  wake()
}
document.addEventListener('keydown', (e) => {
  if (
    flat ||
    cv.open ||
    dialog.open ||
    e.metaKey ||
    e.altKey ||
    e.ctrlKey ||
    scrollY < start - 2 ||
    scrollY > start + step * (count - 1) + 2
  )
    return
  const delta = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
  const next = Math.round(target) + delta
  if (delta && next >= 0 && next < count) {
    e.preventDefault()
    jump(next)
  }
})
function menu(open) {
  $('nav').classList.toggle('open', open)
  $('#menu').setAttribute('aria-expanded', open)
  $('#menu').textContent = open ? '×' : '☰'
}
$('#menu').onclick = () => menu(!$('nav').classList.contains('open'))
document.addEventListener('click', (e) => {
  if (!e.target.closest('#menu')) menu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') menu(false)
})
function highlight() {
  const links = [...document.querySelectorAll('nav a')]
  let current = links.filter((a) => $(a.hash).getBoundingClientRect().top < 150).pop()
  if (scrollY + innerHeight >= document.body.scrollHeight - 3) current = links.at(-1)
  links.forEach((a) => {
    if (a.classList.contains('active') === (a === current)) return
    a.classList.toggle('active', a === current)
    if (a === current) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  })
}
addEventListener('scroll', scrollUpdate, { passive: true })
addEventListener('resize', () => {
  if (flat !== !!staticMode()) boot()
  else layout()
})
document.addEventListener('visibilitychange', wake)
new IntersectionObserver(([entry]) => {
  paused = !entry.isIntersecting
  stage.classList.toggle('visible', !paused)
  wake()
}).observe(stage)
let gridMode = false
const forced = () =>
  reduced.matches ||
  innerHeight < (innerWidth <= 760 ? 605 : 570) ||
  navigator.connection?.saveData ||
  navigator.deviceMemory <= 2 ||
  navigator.hardwareConcurrency <= 2
const staticMode = () => gridMode || forced()
for (const button of [$('#grid'), $('#spiral')]) {
  button.onclick = () => {
    const next = button.id === 'grid'
    if (next === flat) return
    gridMode = next
    boot()
    if (flat) scrollTo({ top: start, behavior: 'instant' })
    else jump(Math.round(position))
    button.focus({ preventScroll: true })
  }
}
function boot() {
  initMode(!!staticMode())
}
reduced.addEventListener('change', boot)
boot()
document.fonts.ready.then(layout)

let copyTimer
$('#copyEmail').onclick = async () => {
  const email = $('.email').textContent
  let copied = false
  try {
    await navigator.clipboard.writeText(email)
    copied = true
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('.email'))
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    try {
      copied = document.execCommand('copy')
    } catch {}
  }
  $('#notice').textContent = copied ? 'Email copied' : 'Email selected. Use your device’s Copy command.'
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => ($('#notice').textContent = ''), 3500)
}
if (!reduced.matches) {
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('arrive')
          reveal.unobserve(entry.target)
        }
      }),
    { threshold: 0.08 },
  )
  document.querySelectorAll('#about>div,#contact .wrap').forEach((el) => reveal.observe(el))
}

$('.resume').onclick = () => {
  const pic = $('#cv img')
  if (!pic.hasAttribute('src')) pic.src = pic.dataset.src
  clearTimeout(idle)
  cv.showModal()
  cv.scrollTop = 0
}
$('#cv button').onclick = () => cv.close()
cv.onclick = (e) => {
  if (e.target === cv) cv.close()
}
cv.onclose = wake

const character = $('.character')
function look(x = 0, y = 0) {
  character.style.setProperty('--x', x + 'px')
  character.style.setProperty('--y', y + 'px')
}
addEventListener(
  'pointermove',
  (e) => {
    if (
      e.pointerType !== 'mouse' ||
      reduced.matches ||
      cv.open ||
      dialog.open ||
      !character.classList.contains('awake')
    )
      return
    const box = character.getBoundingClientRect()
    const dx = e.clientX - box.left - box.width * 0.44,
      dy = e.clientY - box.top - box.height * 0.34
    const scale = Math.max(80, Math.hypot(dx, dy))
    look((3.1 * dx) / scale, (3 * dy) / scale)
  },
  { passive: true },
)
document.addEventListener('pointerleave', () => look())
new IntersectionObserver(([entry]) => character.classList.toggle('awake', entry.isIntersecting)).observe(
  character,
)

// These small, standalone examples run in the browser, independently of the CUDA projects.
function demo(i) {
  const box = $('#example'),
    image = i === 4
  box.innerHTML = `<h3>Try it in your browser</h3>
 <p>${image ? 'Compare the source image with grayscale and Sobel edge detection.' : 'Change the second tone’s strength to see which frequency dominates.'}</p>
 <canvas width="480" height="204" aria-label="${image ? 'Image filter preview' : 'Frequency spectrum of the two tones'}"></canvas>
 ${image ? '<div class="filters"><button>Original</button><button>Grayscale</button><button>Edges</button></div>' : '<label for="amp">880 Hz tone strength</label><input type="range" min="0" max="100" value="35" id="amp">'}
 <div role="status"></div><small>JavaScript example · No CUDA or GPU benchmark runs here.</small>`
  const canvas = box.querySelector('canvas'),
    ctx = canvas.getContext('2d'),
    status = box.querySelector('[role=status]')
  const W = canvas.width,
    H = canvas.height
  if (image) {
    const source = new Image()
    const buttons = [...box.querySelectorAll('button')]
    buttons.forEach((b) => (b.disabled = true))
    function preview(useSource) {
      buttons.forEach((b) => (b.disabled = false))
      if (!box.isConnected) return
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, W, H)
      if (useSource) ctx.drawImage(source, 0, -135, W, W)
      else {
        ctx.fillStyle = '#164afa'
        ctx.fillRect(60, 38, 132, 132)
        ctx.fillStyle = '#fb9841'
        ctx.beginPath()
        ctx.arc(238, 104, 87, 0, 2 * Math.PI)
        ctx.fill()
        ctx.fillStyle = '#063554'
        ctx.font = 'bold 100px monospace'
        ctx.fillText('</>', 258, 138)
      }
      const original = ctx.getImageData(0, 0, W, H),
        mono = ctx.createImageData(W, H),
        edge = ctx.createImageData(W, H)
      const gray = new Float32Array(W * H)
      gray.forEach((_, k) => {
        const j = 4 * k,
          d = original.data
        gray[k] = 0.299 * d[j] + 0.587 * d[j + 1] + 0.114 * d[j + 2]
        mono.data.fill(gray[k], j, j + 3)
        mono.data[j + 3] = edge.data[j + 3] = 255
      })
      for (let y = 1; y < H - 1; y++)
        for (let x = 1; x < W - 1; x++) {
          const k = y * W + x,
            p = k - W,
            q = k + W,
            g = gray
          const dx = g[p + 1] + 2 * g[k + 1] + g[q + 1] - g[p - 1] - 2 * g[k - 1] - g[q - 1]
          const dy = g[q - 1] + 2 * g[q] + g[q + 1] - g[p - 1] - 2 * g[p] - g[p + 1]
          edge.data.fill(Math.hypot(dx, dy), 4 * k, 4 * k + 3)
        }
      buttons.forEach(
        (b, k) =>
          (b.onclick = () => {
            ctx.putImageData([original, mono, edge][k], 0, 0)
            buttons.forEach((el) => el.setAttribute('aria-pressed', String(el === b)))
            status.textContent = b.textContent + ' selected'
          }),
      )
      buttons[0].click()
    }
    source.onload = () => preview(true)
    source.onerror = () => preview(false)
    if (location.protocol === 'file:') preview(false)
    else source.src = 'developer.webp'
  } else {
    const input = $('#amp')
    input.oninput = () => {
      const amp = Number(input.value) / 100
      const signal = Float32Array.from(
        { length: 400 },
        (_, k) =>
          0.6 * Math.sin((2 * Math.PI * 440 * k) / 4000) + amp * Math.sin((2 * Math.PI * 880 * k) / 4000),
      )
      ctx.fillStyle = '#060c19'
      ctx.fillRect(0, 0, W, H)
      let peak = 0,
        hz = 0
      for (let n = 1; n <= 120; n++) {
        let a = 0,
          b = 0
        signal.forEach((sample, k) => {
          const phase = (2 * Math.PI * k * n) / signal.length
          a += sample * Math.cos(phase)
          b += sample * Math.sin(phase)
        })
        const mag = (Math.hypot(a, b) * 2) / signal.length
        if (mag > peak) {
          peak = mag
          hz = n * 10
        }
        ctx.fillStyle = n === 44 ? '#68deff' : '#ff83c3'
        ctx.fillRect(4 + n * 3.85, 170, n === 44 || n === 88 ? 9 : 3, -Math.max(1, mag * 148))
      }
      ctx.font = '16px Mono, monospace'
      ctx.fillStyle = '#fff'
      ctx.fillText('440 Hz', 148, 192)
      ctx.fillText('880 Hz', 315, 192)
      status.textContent =
        amp === 0.6 ? 'Both tones are equally strong' : 'Dominant frequency · ' + hz + ' Hz'
    }
    input.oninput()
  }
}

const related = { SQL: [1], TypeScript: [0, 1], GitHub: [4, 5] }
const matches = document.createElement('div')
matches.className = 'matches'
matches.setAttribute('aria-live', 'polite')
$('.skills').append(matches)
for (const li of document.querySelectorAll('.skills li')) {
  const name = li.textContent.trim()
  const ids = related[name] || work.flatMap((p, i) => (p[2].split(',').includes(name) ? [i] : []))
  if (!ids.length) continue
  const btn = document.createElement('button')
  btn.append(...li.childNodes)
  li.append(btn)
  btn.setAttribute('aria-pressed', 'false')
  const display = () => {
    if (btn.getAttribute('aria-pressed') === 'true') return
    document
      .querySelectorAll('.skills li button')
      .forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
    matches.innerHTML =
      '<strong>' +
      name +
      '</strong>' +
      ids
        .map((i) => '<button aria-haspopup="dialog" data-open="' + i + '">' + work[i][0] + ' ↗</button>')
        .join('')
  }
  btn.onfocus = display
  btn.onpointermove = (event) => {
    if (event.pointerType === 'mouse' && (event.movementX || event.movementY)) display()
  }
  btn.onclick = (e) => {
    display()
    if (e.detail === 0) matches.querySelector('button').focus()
  }
}
$('.skills li button').onfocus()

function signature() {
  if (reduced.matches || location.hash) return
  try {
    if (localStorage.getItem('ds-intro')) return
    localStorage.setItem('ds-intro', '1')
  } catch {}
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 96
  const g = canvas.getContext('2d')
  if (!g) return
  canvas.setAttribute('aria-hidden', 'true')
  g.fillStyle = 'white'
  g.font = 'bold 60px sans-serif'
  g.textAlign = 'center'
  g.fillText('DS', 48, 70)
  const data = g.getImageData(0, 0, 96, 96).data,
    dots = []
  for (let i = 0; i < 96 * 96; i += 2)
    if (data[i * 4 + 3] > 128)
      dots.push([i % 96, Math.floor(i / 96), Math.random() * 170 - 85, Math.random() * 130 - 65])
  $('.brand img').after(canvas)
  const start = performance.now()
  function tick(now) {
    const p = Math.max(0, Math.min(1, (now - start) / 570))
    g.clearRect(0, 0, 96, 96)
    for (const [x, y, a, b] of dots) g.fillRect(x + a * (1 - p) ** 3, y + b * (1 - p) ** 3, 2, 2)
    if (p < 1) requestAnimationFrame(tick)
    else canvas.remove()
  }
  requestAnimationFrame(tick)
}
signature()
