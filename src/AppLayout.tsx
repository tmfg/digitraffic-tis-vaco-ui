import { Outlet } from 'react-router-dom'
import FintrafficNavbar from './components/Navigation/FintrafficNavbar'
import Footer from './components/Footer/Footer'
import VacoAuthenticatedNavbar from './components/Navigation/vaco/VacoAuthenticatedNavbar'
import VacoLandingNavbar from './components/Navigation/vaco/VacoLandingNavbar'
import { useAuthState } from './hooks/auth'
import RedirectingPage from './pages/RedirectingPage'
import { useSearchParams } from 'react-router-dom'
import { useContext, useEffect } from 'react'
import { localStorageKey, supportedLocales } from './i18n'
import { useTranslation } from 'react-i18next'
import AppContextProvider, { AppContext } from './AppContextProvider'
import NoVacoAccess from './components/User/NoVacoAccess'

const AppMain = ({ inTransition }: { inTransition: boolean }) => {
  const { accessDenied } = useContext(AppContext)
  if (inTransition) {
    return null
  }
  return accessDenied ? <NoVacoAccess /> : <Outlet />
}

const AppLayout = () => {
  const { isAuthenticated, inTransition } = useAuthState()
  const [searchParams] = useSearchParams()
  const langQueryParam = searchParams?.get('lang')
  const { i18n } = useTranslation()
  const selectedLocaleCode: string = i18n.resolvedLanguage || i18n.language

  useEffect(() => {
    // URL provided lang query param should overrule the localStorage-saved locale
    if (langQueryParam && selectedLocaleCode !== langQueryParam && supportedLocales.includes(langQueryParam)) {
      i18n
        .changeLanguage(langQueryParam)
        .catch(() => console.error('Error at attempt of changing i18n locale to ', langQueryParam))

      if (!localStorage.getItem(localStorageKey)) {
        localStorage.setItem(localStorageKey, langQueryParam)
      }
    }
  }, [langQueryParam, selectedLocaleCode, i18n])

  return (
    <div className={'app-layout'}>
      <AppContextProvider>
        <header>
          <FintrafficNavbar />
          {inTransition && <div></div>}
          {inTransition && <RedirectingPage />}
          {!inTransition && (isAuthenticated ? <VacoAuthenticatedNavbar /> : <VacoLandingNavbar />)}
        </header>
        <main>
          <AppMain inTransition={inTransition} />
        </main>
        <Footer />
      </AppContextProvider>
    </div>
  )
}

export default AppLayout
