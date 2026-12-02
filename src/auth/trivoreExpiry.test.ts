import { UserManager } from 'oidc-client-ts'
import { describe, it, expect, vi } from 'vitest'
import { removeExpiredUser, watchAccessTokenExpiry } from './trivoreConfig'

const fakeManager = (user: { expired: boolean } | null) => {
  let handler: (() => void) | undefined
  const manager = {
    getUser: vi.fn(() => Promise.resolve(user)),
    removeUser: vi.fn(() => Promise.resolve()),
    events: {
      addAccessTokenExpired: vi.fn((h: () => void) => {
        handler = h
      }),
      removeAccessTokenExpired: vi.fn()
    }
  }
  return { manager: manager as unknown as UserManager, mocks: manager, fire: () => handler?.() }
}

describe('Trivore session expiry', () => {
  it('removes a stored user whose token has expired', async () => {
    const { manager, mocks } = fakeManager({ expired: true })
    await removeExpiredUser(manager)
    expect(mocks.removeUser).toHaveBeenCalledTimes(1)
  })

  it('keeps a stored user whose token is valid', async () => {
    const { manager, mocks } = fakeManager({ expired: false })
    await removeExpiredUser(manager)
    expect(mocks.removeUser).not.toHaveBeenCalled()
  })

  it('removes the user when the access token expires on an open page', () => {
    const { manager, mocks, fire } = fakeManager({ expired: false })
    const stop = watchAccessTokenExpiry(manager)
    fire()
    expect(mocks.removeUser).toHaveBeenCalledTimes(1)
    stop()
    expect(mocks.events.removeAccessTokenExpired).toHaveBeenCalledTimes(1)
  })
})
