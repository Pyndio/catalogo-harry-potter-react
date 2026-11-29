import { extractYear } from '../utils/formatDate.js'

export default function BookDetails({ book, onClose }) {
  return (
    <article className="card" aria-label={`Detalhes de ${book.title}`}>
      <div className="card__cover">
        {book.cover ? (
          <img src={book.cover} alt={`Capa do livro ${book.title}`} />
        ) : (
          <div className="card__no-cover">Sem capa disponível</div>
        )}
      </div>

      <div className="card__body">
        <h2 className="card__title">{book.title}</h2>
        <p className="card__meta">
          Publicado em <strong>{extractYear(book.releaseDate)}</strong>
          {book.pages ? (
            <>
              {' '}
              &middot; <strong>{book.pages}</strong> páginas
            </>
          ) : null}
        </p>
        <p className="card__description">
          {book.description || 'Descrição não disponível.'}
        </p>
        <button type="button" className="btn btn--secondary" onClick={onClose}>
          Fechar detalhes
        </button>
      </div>
    </article>
  )
}
