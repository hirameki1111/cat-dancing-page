export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="layout__header">
        <h1>🐱 춤추는 고양이</h1>
        <p>버튼을 눌러 고양이를 춤추게 해보세요!</p>
      </header>
      <main className="layout__main">{children}</main>
      <footer className="layout__footer">
        <small>made with React + CSS keyframes</small>
      </footer>
    </div>
  )
}
