import { UserManager, UserManagerSettings, WebStorageStateStore } from 'oidc-client-ts'
import { Bootstrap, Environment } from '../types/Bootstrap'

const TRIVORE_SCOPE = 'openid profile'

let userManager: UserManager | undefined

/**
 * Address of the UI, which is the redirect and post-logout address registered for the Trivore client.
 */
export const trivoreBaseUrl = (bootstrap: Bootstrap): string => {
  const origin = bootstrap.environment === Environment.Local ? 'http://localhost:5173' : bootstrap.baseUrl
  return origin + import.meta.env.BASE_URL.replace(/\/+$/, '') + '/'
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
