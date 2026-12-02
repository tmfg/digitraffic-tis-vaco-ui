import {
  AccountInfo,
  BrowserAuthError,
  InteractionRequiredAuthError,
  InteractionStatus,
  IPublicClientApplication
} from '@azure/msal-browser'
import { loginRequest, tokenRequest } from '../authConfig'
import { Bootstrap } from '../types/Bootstrap'
import { useIsAuthenticated, useMsal } from '@azure/msal-react'
import { AuthContext } from 'react-oidc-context'
import { useContext, useEffect, useMemo, useState } from 'react'
import { getTrivoreUserManager } from '../auth/trivoreConfig'
import { currentRoute } from '../auth/returnPath'

let bootstrap: Bootstrap
export function initializeBootstrap(b: Bootstrap) {
  bootstrap = b
}

export const isTrivoreLogin = (): boolean => bootstrap?.authProvider === 'trivore'

/** The signed-in user of the Trivore login, or undefined for a visitor and for an expired session. */
const getTrivoreUser = async () => {
  const user = await getTrivoreUserManager()?.getUser()
  return user?.expired === true ? undefined : (user ?? undefined)
}

/**
 * Whether a user has signed in. A visitor needs no token for the open endpoints.
 */
export const hasSession = async (msalInstance: IPublicClientApplication): Promise<boolean> => {
  if (isTrivoreLogin()) {
    return (await getTrivoreUser()) !== undefined
  }
  return msalInstance.getActiveAccount() !== null
}

/* istanbul ignore next 56 -- @preserve */
export const acquireToken = async (
  msalInstance: IPublicClientApplication,
  inProgress: InteractionStatus
): Promise<{ accessToken: string } | void> => {
  if (isTrivoreLogin()) {
    // The Trivore client has no refresh token. An expired session shows the logged-out state.
    const user = await getTrivoreUser()
    return user ? { accessToken: user.access_token } : undefined
  }
  const account: AccountInfo | null = msalInstance.getActiveAccount()
  if (!account) {
    // Here could have been an attempt to login,
    // but that (supposedly) should be handled but the <AuthenticatedTemplate> instead
    return
  }
  return msalInstance
    .acquireTokenSilent(tokenRequest(account, bootstrap.clientId))
    .then((tokenResponse) => {
      return tokenResponse
    })
    .catch((error) => {
      console.error('Acquiring token failed ', isUserInTransition(inProgress), error, msalInstance.getActiveAccount())
      if (
        (error instanceof InteractionRequiredAuthError || error instanceof BrowserAuthError) &&
        !isUserInTransition(inProgress)
      ) {
        // fallback to interaction when silent call fails
        return msalInstance.acquireTokenRedirect(loginRequest(bootstrap.clientId))
      }
    })
}

/* istanbul ignore next 56 -- @preserve */
export const login = (msalInstance: IPublicClientApplication) => {
  if (isTrivoreLogin()) {
    return getTrivoreUserManager()?.signinRedirect({ state: currentRoute() })
  }
  return msalInstance.loginRedirect(loginRequest(bootstrap.clientId))
}

/* istanbul ignore next 56 -- @preserve */
export const logout = (msalInstance: IPublicClientApplication) => {
  if (isTrivoreLogin()) {
    getTrivoreUserManager()
      ?.signoutRedirect()
      .catch((error) => {
        console.error(error)
      })
    return
  }
  const activeAccount = msalInstance.getActiveAccount()
  if (activeAccount) {
    const logoutRequest = {
      account: msalInstance.getActiveAccount()
    }
    msalInstance.logoutRedirect(logoutRequest).catch((error) => {
      console.error(error)
    })
  }
}

export const isUserInTransition = (status: InteractionStatus) => {
  return (
    status === InteractionStatus.Startup ||
    status === InteractionStatus.Logout ||
    status == InteractionStatus.HandleRedirect
  )
}

export type AuthState = {
  isAuthenticated: boolean
  /** True while a redirect or a callback is in progress. */
  inTransition: boolean
  /** True when the sign-in state is settled, so a page may fetch. */
  ready: boolean
}

/**
 * Provider-neutral sign-in state. The Trivore provider supplies the OIDC context. Without it the state comes from MSAL.
 * Every hook runs on every render, so the order of hooks never changes.
 */
export const useAuthState = (): AuthState => {
  const { inProgress } = useMsal()
  const msalAuthenticated = useIsAuthenticated()
  const oidc = useContext(AuthContext)
  if (oidc) {
    return {
      isAuthenticated: oidc.isAuthenticated,
      inTransition: oidc.isLoading,
      ready: !oidc.isLoading
    }
  }
  return {
    isAuthenticated: msalAuthenticated,
    inTransition: isUserInTransition(inProgress),
    ready: inProgress === InteractionStatus.None
  }
}

export type AuthProfile = {
  name?: string
  username?: string
  email?: string
}

/**
 * Name, user name and email of the signed-in user. The email of an Entra user comes from the token, not from here.
 */
export const useAuthProfile = (): AuthProfile | undefined => {
  const { instance } = useMsal()
  const oidc = useContext(AuthContext)
  let found: AuthProfile | undefined
  if (oidc) {
    const profile = oidc.user?.profile
    found = profile ? { name: profile.name, username: profile.preferred_username, email: profile.email } : undefined
  } else {
    const account = instance.getActiveAccount()
    found = account ? { name: account.name, username: account.username } : undefined
  }
  const present = found !== undefined
  const name = found?.name
  const username = found?.username
  const email = found?.email
  // The object is stable between renders, because callers list it in effect dependencies.
  return useMemo(() => (present ? { name, username, email } : undefined), [present, name, username, email])
}

export const useAcquireToken = () => {
  const { instance, inProgress } = useMsal()
  const { isAuthenticated, ready } = useAuthState()
  const [accessToken, setAccessToken] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false
    if (ready && isAuthenticated && !accessToken) {
      acquireToken(instance, inProgress).then(
        (tokenResult) => {
          if (!tokenResult || ignore) {
            // TODO: At some point, show some error notification
            return
          }
          setAccessToken(tokenResult.accessToken)
        },
        (error) => {
          // TODO: Once useEffectEvent hook is released in a stable version of React, let's use it and make error handler components-specific
          return Promise.reject(error)
        }
      )
    }
    return () => {
      ignore = true
    }
  }, [accessToken, ready, inProgress, instance, isAuthenticated])

  useEffect(() => {
    // A signed-out or expired session must not keep a cached token.
    if (ready && !isAuthenticated && accessToken) {
      setAccessToken(null)
    }
  }, [accessToken, ready, isAuthenticated])

  return [accessToken]
}

