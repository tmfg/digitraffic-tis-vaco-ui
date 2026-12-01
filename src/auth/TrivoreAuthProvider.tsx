import React, { useState } from 'react'
import { AuthProvider } from 'react-oidc-context'
import { Bootstrap } from '../types/Bootstrap'
import { createTrivoreUserManager } from './trivoreConfig'

type Props = {
  bootstrap: Bootstrap
  children: React.ReactNode
}

const clearAuthParams = () => {
  window.history.replaceState({}, document.title, window.location.pathname)
}

const TrivoreAuthProvider = ({ bootstrap, children }: Props) => {
  const [userManager] = useState(() => createTrivoreUserManager(bootstrap))
  return (
    <AuthProvider userManager={userManager} onSigninCallback={clearAuthParams}>
      {children}
    </AuthProvider>
  )
}

export default TrivoreAuthProvider
