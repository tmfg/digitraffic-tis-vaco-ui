import { act, render, screen, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { useContext } from 'react'
import { describe, beforeEach, afterEach, it, expect, vi } from 'vitest'
import AppContextProvider, { AppContext } from './AppContextProvider'
import { bootstrapParams } from './test/unit/vitestSetup'
import { server } from './test/unit/mocks/server'
import { initializeBootstrap } from './hooks/auth'
import { AuthProviderName } from './types/Bootstrap'

const tokenState = vi.hoisted(() => ({ token: 'a.e30.token' }))

vi.mock('./hooks/auth', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./hooks/auth')>()
  return { ...actual, useAcquireToken: () => [tokenState.token] as const }
})

const Probe = () => {
  const { roles, accessDenied } = useContext(AppContext)
  return (
    <>
      <div data-testid="roles">{roles === undefined ? 'undefined' : JSON.stringify(roles)}</div>
      <div data-testid="denied">{String(accessDenied)}</div>
    </>
  )
}

const renderProvider = async (authProvider: AuthProviderName) => {
  initializeBootstrap({ ...bootstrapParams, authProvider })
  await act(async () => {
    render(
      <AppContextProvider>
        <Probe />
      </AppContextProvider>
    )
  })
}

describe('AppContextProvider roles and access', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('takes the roles from /api/me', async () => {
    server.use(
      http.get('http://localhost:8080/api/me', () =>
        HttpResponse.json({ data: { companies: [], roles: ['vaco.admin', 'vaco.apiuser'] } })
      )
    )
    await renderProvider('trivore')

    await waitFor(() => expect(screen.getByTestId('roles')).toHaveTextContent('["vaco.admin","vaco.apiuser"]'))
    expect(screen.getByTestId('denied')).toHaveTextContent('false')
  })

  it('marks access as denied when /api/me answers 401 after a Trivore login', async () => {
    server.use(http.get('http://localhost:8080/api/me', () => HttpResponse.json({}, { status: 401 })))
    await renderProvider('trivore')

    await waitFor(() => expect(screen.getByTestId('denied')).toHaveTextContent('true'))
    expect(screen.getByTestId('roles')).toHaveTextContent('[]')
  })

  it('does not mark access as denied for a 401 after an Entra login', async () => {
    server.use(http.get('http://localhost:8080/api/me', () => HttpResponse.json({}, { status: 401 })))
    await renderProvider('entra')

    await waitFor(() => expect(screen.getByTestId('roles')).toHaveTextContent('[]'))
    expect(screen.getByTestId('denied')).toHaveTextContent('false')
  })
})
