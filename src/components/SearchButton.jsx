export default function SearchButton({ onClick, disabled }) {
  return (
    <button type="button" className="btn btn--primary" onClick={onClick} disabled={disabled}>
      Buscar Livros
    </button>
  )
}
