import { fireEvent, render, screen } from '@testing-library/react'
import i18next from 'i18next'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import NoVacoAccess from './NoVacoAccess'

const { logout, fdsButton, msalInstance } = vi.hoisted(() => ({
  logout: vi.fn(),
  fdsButton: vi.fn(),
  msalInstance: { id: 'msal-instance' }
}))

vi.mock('@azure/msal-react', () => ({ useMsal: () => ({ instance: msalInstance }) }))
vi.mock('../../hooks/auth', () => ({ logout }))
vi.mock('../fds/FdsButtonComponent', async () => {
  const { FdsButtonComponent } = (await import('../../test/unit/mocks/fdsComponents')).fdsComponentMocks.button
  return {
    FdsButtonComponent: (props: Parameters<typeof FdsButtonComponent>[0]) => {
      fdsButton(props)
      return <FdsButtonComponent {...props} />
    }
  }
})

describe('NoVacoAccess', () => {
  let logoutLabel = ''

  beforeEach(() => {
    logoutLabel = i18next.t('vaco:logout')
    logout.mockReset()
    fdsButton.mockReset()
    render(<NoVacoAccess />)
  })

  it('renders the logout button as an FDS button', () => {
    expect(fdsButton).toHaveBeenCalledWith(expect.objectContaining({ label: logoutLabel }))
  })

  it('logs out with the MSAL instance when the button is clicked', () => {
    fireEvent.click(screen.getByRole('button', { name: logoutLabel }))

    expect(logout).toHaveBeenCalledTimes(1)
    expect(logout).toHaveBeenCalledWith(msalInstance)
  })
})
