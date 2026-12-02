import { User } from 'oidc-client-ts'
import { beforeEach, describe, expect, it } from 'vitest'
import { currentRoute, restoreRoute } from './returnPath'

const userWithState = (state: unknown) => ({ state }) as unknown as User

describe('route after Trivore login', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/')
  })

  it('reads the current route with its search and hash', () => {
    window.history.replaceState({}, '', '/admin/companies?page=2#top')
    expect(currentRoute()).toBe('/admin/companies?page=2#top')
  })

  it('restores the saved route and tells the router', () => {
    window.history.replaceState({}, '', '/?code=abc&state=xyz')
    let popped = 0
    const onPop = () => popped++
    window.addEventListener('popstate', onPop)
    restoreRoute(userWithState('/admin/companies?page=2#top'))
    window.removeEventListener('popstate', onPop)
    expect(window.location.pathname + window.location.search + window.location.hash).toBe(
      '/admin/companies?page=2#top'
    )
    expect(popped).toBe(1)
  })

  it.each([['//evil.example'], ['https://evil.example'], [String.raw`/\evil.example`], ['/\t/evil.example'], [42], [undefined], [null]])(
    'falls back to the path without auth params for the unsafe state %s',
    (state) => {
      window.history.replaceState({}, '', '/data/results?code=abc&state=xyz')
      restoreRoute(userWithState(state))
      expect(window.location.pathname).toBe('/data/results')
      expect(window.location.search).toBe('')
    }
  )

  it('falls back to the path without auth params when there is no user', () => {
    window.history.replaceState({}, '', '/data/results?code=abc&state=xyz')
    restoreRoute(undefined)
    expect(window.location.pathname + window.location.search).toBe('/data/results')
  })
})
