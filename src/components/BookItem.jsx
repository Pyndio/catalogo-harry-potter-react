import { extractYear } from '../utils/formatDate.js'

export default function BookItem({ book, isSelected, onSelect }) {
  return (
    <li>
      <button
        type="button"
        className={`book-item${isSelected ? ' book-item--selected' : ''}`}
        onClick={() => onSelect(book)}
        aria-pressed={isSelected}
      >
        <span className="book-item__title">{book.title}</span>
        <span className="book-item__year">{extractYear(book.releaseDate)}</span>
      </button>
    </li>
  )
}
