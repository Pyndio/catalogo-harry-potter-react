import { useState } from 'react'
import Header from './components/Header.jsx'
import SearchButton from './components/SearchButton.jsx'
import LoadingMessage from './components/LoadingMessage.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'
import BookList from './components/BookList.jsx'
import BookDetails from './components/BookDetails.jsx'
import { fetchBooks } from './services/potterApi.js'

export default function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedBook, setSelectedBook] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)

  async function handleSearch() {
    setLoading(true)
    setError(null)
    setSelectedBook(null)

    try {
      const data = await fetchBooks()
      setBooks(data)
      setHasSearched(true)
    } catch (err) {
      console.error(err)
      setError('Não foi possível buscar os livros. Verifique sua conexão e tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  function handleSelectBook(book) {
    setSelectedBook(book)
  }

  function handleCloseDetails() {
    setSelectedBook(null)
  }

  const showList = !loading && !error && hasSearched

  return (
    <div className="app">
      <Header />

      <main className="main">
        <SearchButton
          onClick={handleSearch}
          disabled={loading}
        />

        {loading && <LoadingMessage />}

        {error && <ErrorMessage message={error} onRetry={handleSearch} />}

        {selectedBook && !loading && (
          <BookDetails book={selectedBook} onClose={handleCloseDetails} />
        )}

        {showList && (
          <BookList
            books={books}
            selectedBook={selectedBook}
            onSelect={handleSelectBook}
          />
        )}
      </main>

      <footer className="footer">
        Dados fornecidos pela{' '}
        <a href="https://github.com/fedeperin/potterapi" target="_blank" rel="noreferrer">
          PotterAPI
        </a>
      </footer>
    </div>
  )
}
