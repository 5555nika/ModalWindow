/// <reference types="vitest/globals" />
import { describe, expect, it, vi, beforeEach } from 'vitest'
import { App } from './App'
import { render, screen, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import userEvent from '@testing-library/user-event'

// Ant Design requires window.matchMedia mock in jsdom
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
    })),
})

const mockData = {
  users: [
    {
      id: 1,
      name: 'John Doe',
      age: 30,
      contacts: {
        email: 'john@example.com',
        phone: '123456789'
      }
    }
  ]
}

describe('Modal', () => {

    beforeEach(() => {
        globalThis.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => mockData,
        } as Response)
    })

    it('opens and closes correctly', async () => {

    const user = userEvent.setup()

    render(<App />)

    // 1. Проверяем, что изначально модалки (dialog) нет в документе
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    // 2. Ждем появления ссылки открытия "Close Modal" в таблице
    const openBtn = await screen.findByText('Close Modal', {}, { timeout: 3000 })
    await user.click(openBtn)

    // 3. Ждем открытия модального диалога и появления предзаполненного поля с email
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    const emailInput = await screen.findByDisplayValue('john@example.com')
    expect(emailInput).toBeInTheDocument()

    // 4. Находим текст "Close" на синей кнопке и кликаем
    const closeBtn = screen.getByText('Close')
    await user.click(closeBtn)

    // 5. Ждем закрытия модалки
    await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    })

})