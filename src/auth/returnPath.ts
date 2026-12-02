import { User } from 'oidc-client-ts'

/**
 * The route of the page as the router sees it: path, search and hash.
 */
export const currentRoute = (): string => window.location.pathname + window.location.search + window.location.hash

/**
 * Returns the value as a same-origin relative route, or undefined for anything else.
 * A route starts with a single slash. The resolved address must keep the origin of the page.
 */
const toSafeRoute = (value: unknown): string | undefined => {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) {
    return undefined
  }
  const resolved = new URL(value, window.location.origin)
  if (resolved.origin !== window.location.origin) {
    return undefined
  }
  return resolved.pathname + resolved.search + resolved.hash
}

/**
 * Replaces the callback address with the route the user left for the login. An unsafe or missing route keeps
 * the current path and drops the authorization parameters. A popstate event makes the router read the new address,
 * because the router does not observe replaceState.
 */
export const restoreRoute = (user: User | void): void => {
  const route = toSafeRoute(user?.state) ?? window.location.pathname
  window.history.replaceState(window.history.state, document.title, route)
  window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }))
}
