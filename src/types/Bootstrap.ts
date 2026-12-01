export interface Bootstrap {
  environment: Environment
  baseUrl: string
  tenantId: string
  clientId: string
  buildInfo: string
  authProvider?: AuthProviderName
  trivoreAuthority?: string
  trivoreClientId?: string
}

export type AuthProviderName = 'entra' | 'trivore'

export enum Environment {
  Local = 'local',
  Dev = 'dev',
  Test = 'tst',
  Prod = 'prd'
}
