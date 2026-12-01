import { act, renderHook, waitFor } from '@testing-library/react'
import { AuthContext, AuthContextProps } from 'react-oidc-context'
import { createElement, ReactNode, useState } from 'react'
import { describe, it, expect, vi } from 'vitest'
import { initializeBootstrap, useAcquireToken } from './auth'
import { bootstrapParams } from '../test/unit/vitestSetup'

const userRequest = vi.hoisted(() => ({
  pending: undefined as undefined | ((user: { access_token: string; expired: boolean }) => void)
}))

vi.mock('../auth/trivoreConfig', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../auth/trivoreConfig')>()
  return {
    ...actual,
    getTrivoreUserManager: () => ({
      getUser: () =>
        userRequest.pending
          ? new Promise((resolve) => {
              userRequest.pending = resolve
            })
          : Promise.resolve({ access_token: 'tok', expired: false })
    })
  }
})

const context = (isAuthenticated: boolean) =>
  ({ isAuthenticated, isLoading: false, user: undefined }) as unknown as AuthContextProps

describe('useAcquireToken under a Trivore login', () => {
  it('drops the cached token when the session ends', async () => {
    initializeBootstrap({ ...bootstrapParams, authProvider: 'trivore' })
    let endSession: () => void = () => undefined
    const wrapper = ({ children }: { children: ReactNode }) => {
      const [authenticated, setAuthenticated] = useState(true)
      endSession = () => setAuthenticated(false)
      return createElement(AuthContext.Provider, { value: context(authenticated) }, children)
    }

    const { result } = renderHook(() => useAcquireToken(), { wrapper })
    await waitFor(() => expect(result.current[0]).toBe('tok'))

    act(() => endSession())

    await waitFor(() => expect(result.current[0]).toBeNull())
  })

  it('ignores a token that arrives after the session ended', async () => {
    initializeBootstrap({ ...bootstrapParams, authProvider: 'trivore' })
    userRequest.pending = () => undefined
    let endSession: () => void = () => undefined
    const wrapper = ({ children }: { children: ReactNode }) => {
      const [authenticated, setAuthenticated] = useState(true)
      endSession = () => setAuthenticated(false)
      return createElement(AuthContext.Provider, { value: context(authenticated) }, children)
    }
    const seen: (string | null)[] = []

    const { result } = renderHook(
      () => {
        const [token] = useAcquireToken()
        seen.push(token)
        return [token]
      },
      { wrapper }
    )
    await waitFor(() => expect(userRequest.pending).toBeTypeOf('function'))
    act(() => endSession())
    await act(async () => {
      userRequest.pending?.({ access_token: 'late', expired: false })
      await Promise.resolve()
    })
    userRequest.pending = undefined

    expect(result.current[0]).toBeNull()
    expect(seen).not.toContain('late')
  })
})
