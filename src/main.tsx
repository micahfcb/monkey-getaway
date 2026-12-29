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
game()

// Let the first page finish before saving the other chapters for offline play.
if (import.meta.env.PROD && 'serviceWorker' in navigator &&
    (!['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || location.search.includes('testOffline'))) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./offline.js').catch(() => { /* private browsing or no storage */ })
  }, { once: true })
}
