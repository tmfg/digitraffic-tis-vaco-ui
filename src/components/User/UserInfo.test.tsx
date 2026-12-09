import { act, render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { AuthContext, AuthContextProps } from 'react-oidc-context'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi } from 'vitest'
import UserInfo from './UserInfo'
import { server } from '../../test/unit/mocks/server'

const renders = vi.hoisted(() => ({ count: 0 }))

vi.mock('../../hooks/auth', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../hooks/auth')>()
  return {
    ...actual,
    useAcquireToken: () => {
      renders.count += 1
      if (renders.count > 50) {
        throw new Error('UserInfo rendered more than 50 times: update loop')
      }
      return ['a.eyJlbWFpbCI6InVzZXJAZXhhbXBsZS5jb20ifQ.token'] as const
    }
  }
})

const signedIn = {
  isAuthenticated: true,
  isLoading: false,
  user: { profile: { name: 'Test User', preferred_username: 'test.user', email: 'user@example.com' } }
} as unknown as AuthContextProps

describe('UserInfo under a Trivore login', () => {
  it('renders the profile without an update loop', async () => {
    server.use(
      http.get('http://localhost:8080/api/me', () => HttpResponse.json({ data: { companies: [], roles: ['vaco.admin'] } }))
    )
    const errors = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    await act(async () => {
      render(
        <MemoryRouter>
          <AuthContext.Provider value={signedIn}>
            <UserInfo />
          </AuthContext.Provider>
        </MemoryRouter>
      )
    })

    expect(screen.getByText('Test User')).toBeInTheDocument()
    expect(screen.getByText('test.user')).toBeInTheDocument()
    const loop = errors.mock.calls.filter((call) => String(call[0]).includes('Maximum update depth'))
    expect(loop).toHaveLength(0)
    errors.mockRestore()
  })
})
