import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { Book } from '../types'
import { BookCard } from './BookCard'

const BOOK: Book = {
  id: '7',
  title: 'Брама Європи',
  author: 'Сергій Плохій',
  year: 2015,
  genre: 'history',
}

describe('BookCard', () => {
  it('показує назву книжки як заголовок, а також автора і рік видання', () => {
    render(
      <BookCard book={BOOK} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('heading', { name: 'Брама Європи' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Сергій Плохій/)).toBeInTheDocument()
    expect(screen.getByText(/2015/)).toBeInTheDocument()
  })

  it('позначає кнопку «В обране» як натиснуту лише коли isFavorite дорівнює true', () => {
    const { rerender } = render(
      <BookCard book={BOOK} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('button', { name: /В обране/, pressed: false }),
    ).toBeInTheDocument()

    rerender(
      <BookCard book={BOOK} isFavorite={true} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('button', { name: /В обране/, pressed: true }),
    ).toBeInTheDocument()
  })

  it('викликає onToggleFavorite з id книжки після натискання кнопки', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()

    render(
      <BookCard
        book={BOOK}
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    await user.click(screen.getByRole('button', { name: /В обране/ }))

    expect(onToggleFavorite).toHaveBeenCalledTimes(1)
    expect(onToggleFavorite).toHaveBeenCalledWith('7')
  })
})
