/**
 * Extrai o ano (4 dígitos) do campo releaseDate retornado pela PotterAPI.
 * Funciona independentemente do formato da data
 * (ex.: "Jun 26, 1997", "26 de jun. de 1997", "1997-06-26").
 * Retorna "Ano não informado" quando não há ano válido.
 */
export function extractYear(releaseDate) {
  if (!releaseDate) return 'Ano não informado'
  const match = String(releaseDate).match(/\b(1[89]\d{2}|20\d{2})\b/)
  return match ? match[1] : 'Ano não informado'
}
