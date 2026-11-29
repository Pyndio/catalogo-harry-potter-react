import { describe, it, expect } from 'vitest'
import { extractYear } from './formatDate'

describe('extractYear', () => {
  it('extrai o ano de data em inglês', () => {
    expect(extractYear('Jun 26, 1997')).toBe('1997')
  })
  it('extrai o ano de data em português', () => {
    expect(extractYear('26 de jun. de 1997')).toBe('1997')
  })
  it('extrai o ano de data ISO', () => {
    expect(extractYear('2003-06-21')).toBe('2003')
  })
  it('retorna mensagem padrão quando vazio', () => {
    expect(extractYear('')).toBe('Ano não informado')
    expect(extractYear(undefined)).toBe('Ano não informado')
  })
})
