import { UserManager, UserManagerSettings, WebStorageStateStore } from 'oidc-client-ts'
import { Bootstrap, Environment } from '../types/Bootstrap'

const TRIVORE_SCOPE = 'openid profile'

let userManager: UserManager | undefined

/**
 * Address of the UI, which is the redirect and post-logout address registered for the Trivore client.
 */
export const trivoreBaseUrl = (bootstrap: Bootstrap): string => {
  const origin = bootstrap.environment === Environment.Local ? 'http://localhost:5173' : bootstrap.baseUrl
  let basePath = import.meta.env.BASE_URL
  while (basePath.endsWith('/')) {
    basePath = basePath.slice(0, -1)
  }
  return origin + basePath + '/'
}

/**
 * OIDC authorization code flow with PKCE. The client has no refresh token, so there is no silent renew.
 */
export const trivoreSettings = (bootstrap: Bootstrap): UserManagerSettings => {
  const baseUrl = trivoreBaseUrl(bootstrap)
  return {
    authority: bootstrap.trivoreAuthority ?? '',
    client_id: bootstrap.trivoreClientId ?? '',
    redirect_uri: baseUrl,
    post_logout_redirect_uri: baseUrl,
    response_type: 'code',
    scope: TRIVORE_SCOPE,
    automaticSilentRenew: false,
    userStore: new WebStorageStateStore({ store: window.localStorage })
  }
}

/**
 * Creates the user manager and shares it with code that runs outside React.
 */
export const createTrivoreUserManager = (bootstrap: Bootstrap): UserManager => {
  userManager = new UserManager(trivoreSettings(bootstrap))
  return userManager
}

export const getTrivoreUserManager = (): UserManager | undefined => userManager

/**
 * Removes a stored user whose access token has expired. The client has no refresh token, so the user signs in again.
 * Removing the user makes the OIDC context report the logged-out state.
 */
export const removeExpiredUser = async (manager: UserManager): Promise<void> => {
  const user = await manager.getUser()
  if (user?.expired === true) {
    await manager.removeUser()
  }
}

/**
 * Removes the user when the access token expires while the page is open. Returns a function that stops the watch.
 */
export const watchAccessTokenExpiry = (manager: UserManager): (() => void) => {
  const onExpired = () => {
    manager.removeUser().catch((error) => console.error(error))
  }
  manager.events.addAccessTokenExpired(onExpired)
  return () => manager.events.removeAccessTokenExpired(onExpired)
}
