import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../tests/axe'
import { server } from '../tests/server'
import { App } from './App'

describe('App', () => {
  it('показує завантаження, а потім список із дванадцяти книжок', async () => {
    render(<App />)

    expect(screen.getByText('Завантажуємо книжки…')).toBeInTheDocument()

    const cards = await screen.findAllByRole('article')
    expect(cards).toHaveLength(12)
  })

  it('фільтрує книжки за пошуковим запитом', async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findAllByRole('article')
    await user.type(screen.getByRole('searchbox'), 'Космос')

    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(1)
    expect(
      screen.getByRole('article', { name: 'Космос' }),
    ).toBeInTheDocument()
  })

  it('фільтрує книжки за обраним жанром', async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findAllByRole('article')
    await user.selectOptions(screen.getByLabelText('Жанр'), 'Наука')

    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(3)
    expect(
      screen.getByRole('article', { name: 'Космос' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('article', { name: 'Місто' }),
    ).not.toBeInTheDocument()
  })

  it('змінює кількість обраних книжок у шапці при натисканні «В обране»', async () => {
    const user = userEvent.setup()
    render(<App />)

    const cosmosCard = await screen.findByRole('article', { name: 'Космос' })
    const cityCard = screen.getByRole('article', { name: 'Місто' })

    expect(screen.getByText('Обране: 0')).toBeInTheDocument()

    await user.click(within(cosmosCard).getByRole('button', { name: /В обране/ }))
    expect(screen.getByText('Обране: 1')).toBeInTheDocument()

    await user.click(within(cityCard).getByRole('button', { name: /В обране/ }))
    expect(screen.getByText('Обране: 2')).toBeInTheDocument()

    await user.click(within(cosmosCard).getByRole('button', { name: /В обране/ }))
    expect(screen.getByText('Обране: 1')).toBeInTheDocument()
  })

  it('показує помилку, якщо сервер відповів 500, і завантажує книжки після натискання «Спробувати ще»', async () => {
    server.use(
      http.get(
        '/api/books',
        () => new HttpResponse(null, { status: 500 }),
        { once: true },
      ),
    )

    const user = userEvent.setup()
    render(<App />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Спробувати ще' }))

    const cards = await screen.findAllByRole('article')
    expect(cards).toHaveLength(12)
  })

  it('не має порушень доступності після завантаження книжок', async () => {
    const { container } = render(<App />)

    await screen.findAllByRole('article')
    await expectNoAxeViolations(container)
  })
})