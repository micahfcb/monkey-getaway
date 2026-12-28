import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { askToKeepStorage } from './shell.js'
import './styles.css'

askToKeepStorage()
// Both begin to load at once, behind the first page.
const scene = import('./scene/index.ts'), audio = import('./audio/index.ts')
scene.catch(() => {}); audio.catch(() => {})
const root = createRoot(document.getElementById('root')!)
const game = () => root.render(<App makeScene={async (canvas, quality) => (await scene).createScene(canvas, quality)} makeAudio={async () => (await audio).createAudio()} />)
// ?page=trip shows one page with made-up progress, for pictures and reviews. It is not in the published game.
if (import.meta.env.DEV && new URLSearchParams(location.search).has('page')) void import('./ui/gallery.tsx').then(({ Gallery }) => root.render(<Gallery />))
else game()
