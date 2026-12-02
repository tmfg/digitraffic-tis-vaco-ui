import { useTranslation } from 'react-i18next'
import AuthRequiredPage from '../Error/AuthRequiredPage'
import { AuthenticatedTemplate, UnauthenticatedTemplate } from '../../auth/AuthTemplates'
import UserInfo from '../../components/User/UserInfo'
import ServiceInfo from '../../components/User/ServiceInfo'

const MyAccount = () => {
  const { t } = useTranslation()

  return (
    <div className={'page-content'}>
      <AuthenticatedTemplate>
        <h1>{t('vaco:user')}</h1>
        <UserInfo />
        <ServiceInfo />
      </AuthenticatedTemplate>
      <UnauthenticatedTemplate>
        <AuthRequiredPage />
      </UnauthenticatedTemplate>
    </div>
  )
}

export default MyAccount
