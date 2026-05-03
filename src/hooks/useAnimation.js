import { useCallback, useState } from 'react'

const DANCE_MOVES = ['groove', 'jump', 'spin', 'wobble']

export function useAnimation(initial = true) {
  const [isPlaying, setIsPlaying] = useState(initial)
  const [moveIndex, setMoveIndex] = useState(0)
  const [speed, setSpeed] = useState(1)

  const toggle = useCallback(() => setIsPlaying((p) => !p), [])
  const nextMove = useCallback(
    () => setMoveIndex((i) => (i + 1) % DANCE_MOVES.length),
    []
  )
  const setMove = useCallback((name) => {
    const idx = DANCE_MOVES.indexOf(name)
    if (idx >= 0) setMoveIndex(idx)
  }, [])

  return {
    isPlaying,
    toggle,
    move: DANCE_MOVES[moveIndex],
    moves: DANCE_MOVES,
    nextMove,
    setMove,
    speed,
    setSpeed,
  }
}
