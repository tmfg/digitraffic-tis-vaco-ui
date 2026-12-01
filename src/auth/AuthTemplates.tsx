import React from 'react'
import { useAuthState } from '../hooks/auth'

type Props = {
  children: React.ReactNode
}

/** Renders its children for a signed-in user, with either login provider. */
export const AuthenticatedTemplate = ({ children }: Props) => {
  const { isAuthenticated, inTransition } = useAuthState()
  return isAuthenticated && !inTransition ? <>{children}</> : null
}

/** Renders its children for a visitor, with either login provider. */
export const UnauthenticatedTemplate = ({ children }: Props) => {
  const { isAuthenticated, inTransition } = useAuthState()
  return !isAuthenticated && !inTransition ? <>{children}</> : null
}
