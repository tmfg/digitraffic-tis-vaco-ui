import { useMsal } from '@azure/msal-react'
import { useTranslation } from 'react-i18next'
import { logout } from '../../hooks/auth'
import { FdsButtonComponent } from '../fds/FdsButtonComponent'

/**
 * Shown when the backend rejects a signed-in Trivore user, because the user is not a VACO admin.
 */
const NoVacoAccess = () => {
  const { t } = useTranslation()
  const { instance } = useMsal()

  return (
    <div className={'page-content'}>
      <h1>{t('user:noAccess.title')}</h1>
      <p>{t('user:noAccess.description')}</p>
      <FdsButtonComponent label={t('vaco:logout')} onClick={() => logout(instance)} />
    </div>
  )
}

export default NoVacoAccess
