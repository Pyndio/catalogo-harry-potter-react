const BASE_URL = 'https://potterapi-fedeperin.vercel.app'
const LANGUAGE = 'pt' // troque para 'en' para usar o endpoint em inglês

export const BOOKS_URL = `${BASE_URL}/${LANGUAGE}/books`

/**
 * Faz GET no endpoint de livros da PotterAPI e retorna o JSON (array de livros).
 * Lança Error se a resposta não for OK ou se o formato for inesperado.
 */
export async function fetchBooks() {
  const response = await fetch(BOOKS_URL)

  if (!response.ok) {
    throw new Error(`Falha na requisição (status ${response.status})`)
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('Formato de resposta inesperado')
  }

  return data
}
