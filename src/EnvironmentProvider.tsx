import {
  AccountInfo,
  EventMessage,
  EventType,
  IPublicClientApplication,
  PublicClientApplication
} from '@azure/msal-browser'
import { msalConfig } from './authConfig'
import { MsalProvider } from '@azure/msal-react'
import { initializeHttpClient } from './HttpClient.ts'
import { Bootstrap } from './types/Bootstrap'
import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
import { initI18n } from './i18n'
import { initializeBootstrap } from './hooks/auth'
import TrivoreAuthProvider from './auth/TrivoreAuthProvider'

const BOOTSTRAP_PATH = '/api/ui/bootstrap'

const fetchBootstrap = async (url: string): Promise<Bootstrap> => {
  try {
    return (await axios.get(url)).data as Bootstrap
  } catch (e) {
    console.warn('Rejecting unparseable json ', e)
    return Promise.reject(e)
  }
}

const getBootstrap = async (): Promise<Bootstrap> => {
  return fetchBootstrap(BOOTSTRAP_PATH).catch(async (pl) => {
    console.error('Primary URL not available, calling secondary hardcoded URL (' + pl + ')')
    return fetchBootstrap('http://localhost:8080' + BOOTSTRAP_PATH)
  })
}

type Props = {
  children: React.ReactNode
}

export const EnvironmentContext = createContext<Bootstrap | undefined>(undefined)

const EnvironmentProvider = ({ children }: Props) => {
  const [bootstrap, setBootstrap] = useState<Bootstrap | undefined>(undefined)
  const [msalInstance, setMsalInstance] = useState<IPublicClientApplication>()

  const initializeMsal = async (data: Bootstrap) => {
    const pca: IPublicClientApplication = new PublicClientApplication(msalConfig(data))
    await pca.initialize()

    pca.addEventCallback((event: EventMessage) => {
      if (event.eventType === EventType.LOGIN_SUCCESS) {
        const account: AccountInfo = event.payload as AccountInfo
        if (account) {
          pca.setActiveAccount(account)
        }
      }
    })
    setMsalInstance(pca)
  }

  useEffect(() => {
    const fetchBootstrap = async () => {
      await getBootstrap()
        .then((data: Bootstrap) => {
          // The clients read the bootstrap before the children render, so set it before the state change.
          initializeHttpClient(data)
          initializeBootstrap(data)
          setBootstrap(data)
        })
        .catch((error) => {
          console.error(error)
        })
    }
    fetchBootstrap()
  }, [])

  useEffect(() => {
    if (!msalInstance && bootstrap && bootstrap.authProvider !== 'trivore') {
      initializeMsal(bootstrap).catch((error) =>
        console.error('Error while initializing PublicClientApplication', error)
      )
    }
  }, [msalInstance, bootstrap])

  useEffect(() => {
    initI18n().catch((err) => console.error('Failed to initialize i18n', err))
  }, [])

  if (bootstrap?.authProvider === 'trivore') {
    return (
      <EnvironmentContext.Provider value={bootstrap}>
        <TrivoreAuthProvider bootstrap={bootstrap}>{children}</TrivoreAuthProvider>
      </EnvironmentContext.Provider>
    )
  }

  return (

    <>
      {msalInstance && (
        <EnvironmentContext.Provider value={bootstrap}>
          <MsalProvider instance={msalInstance}>{children}</MsalProvider>
        </EnvironmentContext.Provider>
      )}
    </>
  )
}

export default EnvironmentProvider
