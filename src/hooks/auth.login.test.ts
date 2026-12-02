import { IPublicClientApplication } from '@azure/msal-browser'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { initializeBootstrap, login } from './auth'
import { bootstrapParams } from '../test/unit/vitestSetup'

const signinRedirect = vi.fn(() => Promise.resolve())

vi.mock('../auth/trivoreConfig', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../auth/trivoreConfig')>()
  return { ...actual, getTrivoreUserManager: () => ({ signinRedirect }) }
})

describe('Trivore login', () => {
  beforeEach(() => {
    signinRedirect.mockClear()
    initializeBootstrap({ ...bootstrapParams, authProvider: 'trivore' })
  })

  it('saves the current route in the sign-in state', async () => {
    window.history.replaceState({}, '', '/admin/companies?page=2#top')
    await login({} as IPublicClientApplication)
    expect(signinRedirect).toHaveBeenCalledWith({ state: '/admin/companies?page=2#top' })
  })
})
