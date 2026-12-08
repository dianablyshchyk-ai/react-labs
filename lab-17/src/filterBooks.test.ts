import { describe, expect, it } from 'vitest'
import { filterBooks } from './filterBooks'
import type { Book } from './types'

const BOOKS: Book[] = [
  {
    id: '1',
    title: 'Тіні забутих предків',
    author: 'Михайло Коцюбинський',
    year: 1911,
    genre: 'novel',
  },
  {
    id: '2',
    title: 'Гобіт, або Туди і звідти',
    author: 'Дж. Р. Р. Толкін',
    year: 1937,
    genre: 'fantasy',
  },
  {
    id: '3',
    title: 'Брама Європи',
    author: 'Сергій Плохій',
    year: 2015,
    genre: 'history',
  },
  {
    id: '4',
    title: 'Місто',
    author: 'Валер’ян Підмогильний',
    year: 1928,
    genre: 'novel',
  },
]

const titles = (books: Book[]) => books.map((book) => book.title)

describe('filterBooks', () => {
  it('знаходить книжку за частиною назви', () => {
    const result = filterBooks(BOOKS, 'забутих', 'all')

    expect(titles(result)).toEqual(['Тіні забутих предків'])
  })

  it('знаходить книжку за частиною імені автора', () => {
    const result = filterBooks(BOOKS, 'Плохій', 'all')

    expect(titles(result)).toEqual(['Брама Європи'])
  })

  it('шукає без урахування регістру', () => {
    const result = filterBooks(BOOKS, 'ГОБІТ', 'all')

    expect(titles(result)).toEqual(['Гобіт, або Туди і звідти'])
  })

  it('залишає лише книжки обраного жанру', () => {
    const result = filterBooks(BOOKS, '', 'novel')

    expect(titles(result)).toEqual(['Тіні забутих предків', 'Місто'])
  })

  it('фільтрує одночасно за пошуком і жанром', () => {
    expect(titles(filterBooks(BOOKS, 'Тіні', 'novel'))).toEqual([
      'Тіні забутих предків',
    ])
    expect(titles(filterBooks(BOOKS, 'Гобіт', 'novel'))).toEqual([])
  })

  it('повертає всі книжки, коли пошук порожній і жанр all', () => {
    const result = filterBooks(BOOKS, '', 'all')

    expect(titles(result)).toEqual([
      'Тіні забутих предків',
      'Гобіт, або Туди і звідти',
      'Брама Європи',
      'Місто',
    ])
  })
})
