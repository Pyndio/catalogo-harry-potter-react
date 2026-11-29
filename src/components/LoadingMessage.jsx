export default function LoadingMessage() {
  return (
    <div className="status" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>Buscando livros...</span>
    </div>
  )
}
