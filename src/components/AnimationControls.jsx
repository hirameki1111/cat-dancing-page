const MOVE_LABELS = {
  groove: '그루브',
  jump: '점프',
  spin: '스핀',
  wobble: '워블',
}

export default function AnimationControls({
  isPlaying,
  onToggle,
  move,
  moves,
  onSelectMove,
  speed,
  onSpeedChange,
}) {
  return (
    <section className="controls" aria-label="애니메이션 제어">
      <button
        type="button"
        className={`play-btn ${isPlaying ? 'is-playing' : ''}`}
        onClick={onToggle}
        aria-pressed={isPlaying}
      >
        <span className="play-btn__icon" aria-hidden="true">
          {isPlaying ? '⏸' : '▶'}
        </span>
        <span>{isPlaying ? '정지' : '시작'}</span>
      </button>

      <div className="move-group" role="radiogroup" aria-label="춤 동작 선택">
        {moves.map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={move === m}
            className={`move-chip ${move === m ? 'is-active' : ''}`}
            onClick={() => onSelectMove(m)}
          >
            {MOVE_LABELS[m] ?? m}
          </button>
        ))}
      </div>

      <label className="speed">
        <span>속도 <strong>{speed.toFixed(1)}x</strong></span>
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          aria-label="애니메이션 속도"
        />
      </label>
    </section>
  )
}
