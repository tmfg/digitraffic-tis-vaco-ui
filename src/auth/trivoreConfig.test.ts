import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { trivoreBaseUrl } from './trivoreConfig'
import { bootstrapParams } from '../test/unit/vitestSetup'
import { Environment } from '../types/Bootstrap'

describe('trivoreBaseUrl', () => {
  beforeEach(() => {
    vi.stubEnv('BASE_URL', '/ui')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('ends with a slash for the local environment, as registered for the client', () => {
    expect(trivoreBaseUrl({ ...bootstrapParams, environment: Environment.Local })).toBe('http://localhost:5173/ui/')
  })

  it('ends with a slash for a deployed environment', () => {
    expect(
      trivoreBaseUrl({
        ...bootstrapParams,
        environment: Environment.Dev,
        baseUrl: 'https://digitraffic-tis-dev.aws.fintraffic.cloud'
      })
    ).toBe('https://digitraffic-tis-dev.aws.fintraffic.cloud/ui/')
  })
})
