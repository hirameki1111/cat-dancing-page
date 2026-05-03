import { useEffect } from 'react'
import Layout from './components/Layout'
import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import { useAnimation } from './hooks/useAnimation'
import './styles/animations.css'
import './styles/layout.css'

function App() {
  const {
    isPlaying,
    toggle,
    move,
    moves,
    setMove,
    nextMove,
    speed,
    setSpeed,
  } = useAnimation(true)

  useEffect(() => {
    function onKey(e) {
      if (e.code === 'Space') {
        e.preventDefault()
        toggle()
      } else if (e.key === 'ArrowRight') {
        nextMove()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle, nextMove])

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} move={move} speed={speed} />
      <AnimationControls
        isPlaying={isPlaying}
        onToggle={toggle}
        move={move}
        moves={moves}
        onSelectMove={setMove}
        speed={speed}
        onSpeedChange={setSpeed}
      />
      <p className="hint" aria-hidden="true">
        Space로 시작/정지, →로 다음 동작
      </p>
    </Layout>
  )
}

export default App
