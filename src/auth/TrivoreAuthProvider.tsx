import React, { useEffect, useState } from 'react'
import { AuthProvider } from 'react-oidc-context'
import { Bootstrap } from '../types/Bootstrap'
import { createTrivoreUserManager, removeExpiredUser, watchAccessTokenExpiry } from './trivoreConfig'

type Props = {
  bootstrap: Bootstrap
  children: React.ReactNode
}

const clearAuthParams = () => {
  window.history.replaceState({}, document.title, window.location.pathname)
}

const TrivoreAuthProvider = ({ bootstrap, children }: Props) => {
  const [userManager] = useState(() => createTrivoreUserManager(bootstrap))

  useEffect(() => {
    removeExpiredUser(userManager).catch((error) => console.error(error))
    return watchAccessTokenExpiry(userManager)
  }, [userManager])

  return (
    <AuthProvider userManager={userManager} onSigninCallback={clearAuthParams}>
      {children}
    </AuthProvider>
  )
}

export default TrivoreAuthProvider
