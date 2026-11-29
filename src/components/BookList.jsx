import BookItem from './BookItem.jsx'

export default function BookList({ books, selectedBook, onSelect }) {
  if (books.length === 0) {
    return <p className="status">Nenhum livro encontrado.</p>
  }

  return (
    <section aria-label="Lista de livros">
      <h2 className="section-title">Livros ({books.length})</h2>
      <ul className="book-list">
        {books.map((book) => (
          <BookItem
            key={book.index ?? book.title}
            book={book}
            isSelected={selectedBook?.title === book.title}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </section>
  )
}
