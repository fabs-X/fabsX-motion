// AbsoluteX / Orbit. Geometry in the original 1000-unit small-size vector grid.
// "intro" plays the reveal once; the subsequent 8-second path loops seamlessly.
const turn = Math.PI * 2
const tilt = Math.PI * 44 / 180
const home = -Math.acos(354 / 433)
export const period = 8

function ease(t, start, end) {
  const s = Math.max(0, Math.min(1, (t - start) / (end - start)))
  return s * s * (3 - 2 * s)
}

export function orbit(ctx, t, x, y, width, {intro = true} = {}) {
  const open = intro ? ease(t, .31, .86) : 1
  const first = intro && t < 3.0
  const loop = ((t - (intro ? 3.0 : 0)) % period + period) % period
  const angle = first
    ? home * open - turn * ease(t, .94, 2.38)
    : home - turn * ease(loop, 1.35, 7.0)
  const returnTime = first ? t - 2.38 : loop - 7
  const highlight = Math.exp(-Math.pow(returnTime / .21, 2))

  ctx.save()
  ctx.translate(x, y)
  ctx.scale(width / 819, width / 819)
  const metal = ctx.createLinearGradient(-240, -335, 235, 319)
  metal.addColorStop(0, '#fdf9ef')
  metal.addColorStop(.42, '#e0e2e5')
  metal.addColorStop(.62, '#fffefb')
  metal.addColorStop(1, '#dfd8ce')
  ctx.fillStyle = ctx.strokeStyle = metal
  for (const side of [-1, 1]) {
    ctx.fillRect(side * 394 - 15.5, -193, 31, 386)
    ctx.save()
    ctx.rotate(side * tilt)
    ctx.beginPath()
    if (open < .15) {
      ctx.lineWidth = 22
      ctx.lineCap = 'round'
      ctx.moveTo(-433, 0)
      ctx.lineTo(433, 0)
      ctx.stroke()
    } else {
      ctx.ellipse(0, 0, 444, 86 * open + 11, 0, 0, turn)
      ctx.moveTo(422, 0)
      ctx.ellipse(0, 0, 422, 86 * open - 11, 0, 0, turn)
      ctx.fill('evenodd')
    }
    ctx.restore()
  }
  ctx.rotate(-tilt)
  ctx.translate(433 * Math.cos(angle), 86 * open * Math.sin(angle))
  ctx.rotate(tilt)
  const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, 108)
  halo.addColorStop(0, '#ffecd5ba')
  halo.addColorStop(1, '#ffe9cd00')
  ctx.fillStyle = halo
  ctx.fillRect(-108, -108, 216, 216)
  ctx.beginPath()
  ctx.arc(0, 0, 38, 0, turn)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  if (highlight > .001) {
    ctx.globalAlpha *= highlight
    const ray = ctx.createLinearGradient(-150, 0, 150, 0)
    ray.addColorStop(0, '#fff6e600')
    ray.addColorStop(.5, '#fff6e6eb')
    ray.addColorStop(1, '#fff6e600')
    ctx.fillStyle = ray
    ctx.fillRect(-150, -4, 300, 8)
  }
  ctx.restore()
}
