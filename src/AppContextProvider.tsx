import React, { useState, createContext, useEffect, useMemo } from 'react'
import { Company } from './types/Company'
import { MeResource } from './types/Me'
import { isTrivoreLogin, useAcquireToken } from './hooks/auth'
import { getHeaders, HttpClient } from './HttpClient'
import axios from 'axios'

export type AppContextType = {
  companies: Company[] | undefined
  roles: string[] | undefined
  /** True when the backend rejected a signed-in Trivore user with 401. */
  accessDenied?: boolean
}
export const AppContext = createContext<AppContextType>({ companies: undefined, roles: undefined })
interface AppContextProviderProps {
  children: React.ReactNode
}

const AppContextProvider = ({ children }: AppContextProviderProps) => {
  const [accessToken] = useAcquireToken()
  const [companies, setCompanies] = useState<Company[] | undefined>(undefined)
  const [roles, setRoles] = useState<string[] | undefined>(undefined)
  const [accessDenied, setAccessDenied] = useState(false)

  useEffect(() => {
    if (!accessToken) {
      setCompanies(undefined)
      setRoles(undefined)
      setAccessDenied(false)
    }
  }, [accessToken])

  useEffect(() => {
    let ignore = false
    if (accessToken && !ignore && !companies) {
      HttpClient.get('/api/me', getHeaders(accessToken))
        .then((response) => {
          const responseData: MeResource = response.data as MeResource
          if (responseData) {
            setCompanies(responseData.data.companies)
            setRoles(responseData.data.roles ?? [])
          }
        })
        .catch((error) => {
          // Without a company list a signed-in user is treated as a user with no company
          console.error('Failed to fetch /me data', error)
          if (!ignore) {
            setCompanies([])
            setRoles([])
            setAccessDenied(isTrivoreLogin() && axios.isAxiosError(error) && error.response?.status === 401)
          }
        })
    }
    return () => {
      ignore = true
    }
  }, [accessToken, companies])

  const value = useMemo(() => ({ companies, roles, accessDenied }), [companies, roles, accessDenied])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export default AppContextProvider
