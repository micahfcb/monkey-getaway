/**
 * The road is one photograph of quilted cloth, two rows long, that repeats without an end.
 * Toys come down the glass at an even speed and grow with their way (see `place`). The cloth has to run under them in the same way,
 * and no CSS transform can do that. So thin strips of the photograph are laid under each other, each a little wider.
 */

/** Height of the crest behind which the road begins, and of the kart. 0 is the top of the view, 1 its foot. */
export const CREST = .2, KART = .66
/** The far row stands on the crest. So many rows are in sight. */
export const SEEN = 1.9
const REACH = .49, SHRINK = .58
/** Height of one row on the glass. */
const ROW = REACH / SEEN

/** Where something stands that is `ahead` rows in front of the kart: height on the glass, and size. Below 0 it is already behind. */
export const place = (ahead: number) => ({ y: KART - ahead * ROW, size: 1 - ahead / SEEN * SHRINK })
/** Half of the width of the road, kerbs included, at a height on the glass. */
export const half = (y: number) => .19 + .39 * (y - CREST) / .83
/** Where the photograph is cut for this height: 0 is its top, 1 its foot. Toys stand in the middle of a patch, not on a seam. */
export function cut(y: number, distance: number) {
  const rows = (distance + (KART - y) / ROW + .5) / 2
  return 1 - (rows - Math.floor(rows))
}

/** More points than this cannot be seen on cloth in motion, and a small tablet would have to fill them. */
const MOST = 1024
/** Height of a strip in points of the canvas. */
const STRIP = 2

/** Lays the road for each picture. It does nothing while neither the way nor the size has changed. */
export function pave(canvas: HTMLCanvasElement, cloth: HTMLImageElement) {
  const paint = canvas.getContext('2d')
  let last = NaN, shade: CanvasGradient
  const watch = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect, k = Math.min(1, MOST / Math.max(width, height, 1))
    canvas.width = Math.max(1, Math.round(width * k)); canvas.height = Math.max(1, Math.round(height * k)); last = NaN
    if (!paint) return
    // The cloth bends away over the crest.
    shade = paint.createLinearGradient(0, canvas.height * CREST, 0, canvas.height * (CREST + .09))
    shade.addColorStop(0, '#24143a99'); shade.addColorStop(1, '#24143a00')
  })
  watch.observe(canvas)
  return {
    draw(distance: number) {
      if (!paint || !shade || distance === last || !cloth.complete || !cloth.naturalWidth) return
      last = distance
      const W = canvas.width, H = canvas.height, top = Math.round(H * CREST), wide = cloth.naturalWidth, high = cloth.naturalHeight
      const tall = STRIP / H / ROW / 2 * high
      paint.clearRect(0, 0, W, H)
      // It lies on the land, so it throws a soft edge of shade.
      paint.fillStyle = '#20143224'
      for (const more of [.003, .006, .009]) {
        paint.beginPath()
        for (const [side, y] of [[-1, CREST], [1, CREST], [1, 1], [-1, 1]]) paint.lineTo(W * (.5 + side * (half(y) + more)), H * y)
        paint.fill()
      }
      for (let y = top; y < H; y += STRIP) {
        const w = half(y / H) * W
        paint.drawImage(cloth, 0, Math.max(0, Math.min(high - tall, cut(y / H, distance) * high)), wide, tall, W / 2 - w, y, w * 2, STRIP)
      }
      paint.globalCompositeOperation = 'source-atop'
      paint.fillStyle = shade
      paint.fillRect(0, top, W, H * .09)
      paint.globalCompositeOperation = 'source-over'
    },
    stop: () => watch.disconnect(),
  }
}
