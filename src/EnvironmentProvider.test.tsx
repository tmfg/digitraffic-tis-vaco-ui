import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { useContext } from 'react'
import { AuthContext } from 'react-oidc-context'
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'
import { MsalReactTester } from 'msal-react-tester'
import EnvironmentProvider from './EnvironmentProvider'
import { server } from './test/unit/mocks/server'
import { msalInitTester, resetTester } from './test/unit/vitestSetup'

// The test checks which provider renders. It needs no locale files.
vi.mock('./i18n', () => ({ initI18n: () => Promise.resolve() }))

const Probe = () => {
  const oidc = useContext(AuthContext)
  return <div data-testid="provider">{oidc ? 'oidc' : 'msal'}</div>
}

const serveBootstrap = (authProvider?: string) => {
  server.use(
    http.get('*/api/ui/bootstrap', () =>
      HttpResponse.json({
        environment: 'local',
        baseUrl: 'http://localhost:8080',
        tenantId: 'tenant',
        clientId: 'entra-client',
        authProvider,
        trivoreAuthority: 'https://id-test.fintraffic.trivoreid.net',
        trivoreClientId: '4825901912012767'
      })
    )
  )
}

describe('EnvironmentProvider login provider', () => {
  let msalTester: MsalReactTester

  beforeEach(() => {
    msalTester = msalInitTester()
  })

  afterEach(() => {
    resetTester(msalTester)
  })

  it('renders the OIDC provider when the bootstrap names Trivore', async () => {
    serveBootstrap('trivore')
    render(
      <EnvironmentProvider>
        <Probe />
      </EnvironmentProvider>
    )

    expect(await screen.findByTestId('provider')).toHaveTextContent('oidc')
  })

  it('renders MSAL when the bootstrap names Entra', async () => {
    serveBootstrap('entra')
    render(
      <EnvironmentProvider>
        <Probe />
      </EnvironmentProvider>
    )

    expect(await screen.findByTestId('provider')).toHaveTextContent('msal')
  })
})
