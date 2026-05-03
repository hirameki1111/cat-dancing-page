import catImg from '../assets/images/cat.svg'

export default function DancingCat({ isPlaying, move, speed }) {
  const className = [
    'dancing-cat',
    isPlaying ? `is-playing dance-${move}` : 'is-paused',
  ].join(' ')

  return (
    <div className="stage" aria-live="polite">
      <div className="floor" aria-hidden="true" />
      <div
        className={className}
        style={{ '--speed': speed }}
        role="img"
        aria-label={
          isPlaying ? `고양이가 ${move} 동작으로 춤추고 있습니다` : '고양이가 멈춰 있습니다'
        }
      >
        <img src={catImg} alt="" draggable="false" />
      </div>
    </div>
  )
}
