import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoAxeViolations } from '../../tests/axe'
import { SuggestionForm } from './SuggestionForm'

describe('SuggestionForm', () => {
  it('позначає поля як невалідні і показує помилки в описі при порожній формі', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    const titleInput = screen.getByLabelText('Назва')
    const authorInput = screen.getByLabelText('Автор')
    const emailInput = screen.getByLabelText('Ваш email')

    expect(titleInput).toBeInvalid()
    expect(titleInput).toHaveAccessibleDescription('Вкажіть назву книжки')

    expect(authorInput).toBeInvalid()
    expect(authorInput).toHaveAccessibleDescription('Вкажіть автора')

    expect(emailInput).toBeInvalid()
    expect(emailInput).toHaveAccessibleDescription('Вкажіть email')

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('не надсилає форму без заповненого автора', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'Кобзар')
    await user.type(screen.getByLabelText('Ваш email'), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Автор')).toBeInvalid()
  })

  it('викликає onSubmit зі значеннями полів і показує подяку після відправлення', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)

    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'Кобзар')
    await user.type(screen.getByLabelText('Автор'), 'Тарас Шевченко')
    await user.type(screen.getByLabelText('Ваш email'), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Кобзар',
      author: 'Тарас Шевченко',
      email: 'reader@example.com',
    })

    expect(
      await screen.findByText('Дякуємо! Ми розглянемо вашу пропозицію.'),
    ).toBeInTheDocument()
  })

  it('не має порушень доступності, коли показано помилки', async () => {
    const user = userEvent.setup()
    const { container } = render(<SuggestionForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))
    await expectNoAxeViolations(container)
  })
})
