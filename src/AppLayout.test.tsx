import { act, render, screen, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, beforeEach, afterEach, it, expect, vi } from 'vitest'
import AppLayout from './AppLayout'
import { bootstrapParams } from './test/unit/vitestSetup'
import { server } from './test/unit/mocks/server'
import { initializeBootstrap, logout } from './hooks/auth'
import { AuthProviderName } from './types/Bootstrap'

vi.mock('./hooks/auth', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./hooks/auth')>()
  return {
    ...actual,
    useAcquireToken: () => ['a.e30.token'] as const,
    useAuthState: () => ({ isAuthenticated: true, inTransition: false, ready: true }),
    logout: vi.fn(),
  }
})
vi.mock('./components/Navigation/FintrafficNavbar', () => ({ default: () => null }))
vi.mock('./components/Navigation/vaco/VacoAuthenticatedNavbar', () => ({ default: () => null }))
vi.mock('./components/Navigation/vaco/VacoLandingNavbar', () => ({ default: () => null }))
vi.mock('./components/Footer/Footer', () => ({ default: () => null }))
vi.mock(
  './components/fds/FdsButtonComponent',
  async () => (await import('./test/unit/mocks/fdsComponents')).fdsComponentMocks.button
)

const renderLayout = async (authProvider: AuthProviderName) => {
  initializeBootstrap({ ...bootstrapParams, authProvider })
  await act(async () => {
    render(
      <MemoryRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<div>page content</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    )
  })
}

describe('AppLayout access screen', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows the no-access message and a logout button instead of the page after a 401 from /api/me', async () => {
    server.use(http.get('http://localhost:8080/api/me', () => HttpResponse.json({}, { status: 401 })))
    await renderLayout('trivore')

    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(/\S/)
    expect(screen.queryByText('page content')).not.toBeInTheDocument()
    const button = screen.getByRole('button')
    await act(async () => button.click())
    expect(logout).toHaveBeenCalled()
  })

  it('shows the page when /api/me answers 200', async () => {
    server.use(
      http.get('http://localhost:8080/api/me', () => HttpResponse.json({ data: { companies: [], roles: ['vaco.admin'] } }))
    )
    await renderLayout('trivore')

    await waitFor(() => expect(screen.getByText('page content')).toBeInTheDocument())
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
