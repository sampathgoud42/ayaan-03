import { useRef, useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import GalleryScreen from './components/GalleryScreen.jsx'
import ColoringStudio from './components/ColoringStudio.jsx'
import { getPage } from './lib/artworks.js'

export default function App() {
  const [screen, setScreen] = useState(() =>
    typeof window !== 'undefined' && window.location.search.includes('studio')
      ? 'studio'
      : 'welcome'
  )
  const [pageId, setPageId] = useState('hero-duo')
  const [leaving, setLeaving] = useState(false)
  // per-page coloring progress for this session (pageId -> paint data URL)
  const paintStore = useRef(new Map())

  const go = (next) => {
    setLeaving(true)
    setTimeout(() => {
      setScreen(next)
      setLeaving(false)
    }, 420)
  }

  const savePaint = (dataURL) => {
    if (dataURL) paintStore.current.set(pageId, dataURL)
  }

  if (screen === 'welcome') {
    return <WelcomeScreen leaving={leaving} onStart={() => go('gallery')} />
  }

  if (screen === 'gallery') {
    return (
      <GalleryScreen
        leaving={leaving}
        paintStore={paintStore.current}
        currentId={pageId}
        onBack={() => go('welcome')}
        onPick={(id) => {
          setPageId(id)
          go('studio')
        }}
      />
    )
  }

  return (
    <div className={'transition-opacity duration-500 ' + (leaving ? 'opacity-0' : 'opacity-100')}>
      <ColoringStudio
        page={getPage(pageId)}
        initialPaint={paintStore.current.get(pageId) || null}
        onOpenGallery={(dataURL) => {
          savePaint(dataURL)
          go('gallery')
        }}
      />
    </div>
  )
}
