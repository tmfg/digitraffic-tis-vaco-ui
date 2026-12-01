import { act, renderHook, waitFor } from '@testing-library/react'
import { AuthContext, AuthContextProps } from 'react-oidc-context'
import { createElement, ReactNode, useState } from 'react'
import { describe, it, expect, vi } from 'vitest'
import { initializeBootstrap, useAcquireToken } from './auth'
import { bootstrapParams } from '../test/unit/vitestSetup'

vi.mock('../auth/trivoreConfig', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../auth/trivoreConfig')>()
  return {
    ...actual,
    getTrivoreUserManager: () => ({ getUser: () => Promise.resolve({ access_token: 'tok', expired: false }) })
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
})
