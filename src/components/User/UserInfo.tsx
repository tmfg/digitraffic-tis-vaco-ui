import { useContext, useEffect, useState } from 'react'
import { Company } from '../../types/Company'
import { MeResource } from '../../types/Me'
import { useAcquireToken, useAuthProfile } from '../../hooks/auth'
import { AppContext } from '../../AppContextProvider'
import { getHeaders, HttpClient } from '../../HttpClient'
import KeyValuePairs, { KeyValuePairItem, KeyValuePairVariant } from '../Common/KeyValuePairs/KeyValuePairs'
import { useTranslation } from 'react-i18next'
import { parseJwt } from '../../util/jwt'
import { getCompanyFullName } from '../../util/company'
import { Link } from 'react-router-dom'
import './_UserInfo.scss'

const UserInfo = () => {
  const { t } = useTranslation()
  const [accessToken] = useAcquireToken()
  const account = useAuthProfile()
  const { roles } = useContext(AppContext)
  const [companies, setCompanies] = useState<Company[] | undefined>(undefined)
  const [accountInfo, setAccountInfo] = useState<KeyValuePairItem[]>([])
  const [tokenInfo, setTokenInfo] = useState<KeyValuePairItem[]>([])
  const [companyInfo, setCompanyInfo] = useState<KeyValuePairItem[]>([])

  useEffect(() => {
    let ignore = false
    if (accessToken && !ignore) {
      HttpClient.get('/api/me', getHeaders(accessToken)).then(
        (response) => {
          const responseData: MeResource = response.data as MeResource
          if (responseData) {
            const companiesData: Company[] = responseData.data.companies
            setCompanies(companiesData)
          }
        },
        (error) => {
          console.error('Failed to fetch /me data', error)
          return Promise.reject(error)
        }
      )
    }
    return () => {
      ignore = true
    }
  }, [accessToken])

  useEffect(() => {
    if (account) {
      setAccountInfo([
        {
          label: t('user:name'),
          value: account.name
        },
        {
          label: t('user:username'),
          value: account.username
        }
      ])
    }
    if (accessToken) {
      const jwtObject = parseJwt(accessToken)
      setTokenInfo([
        {
          label: t('user:email'),
          value: account?.email ?? jwtObject?.email
        },
        {
          label: t('user:roles'),
          value: roles ? roles.map((role) => <div key={role}>{role}</div>) : '-'
        }
      ])
    }
    if (companies) {
      setCompanyInfo([
        {
          label: t('user:companies'),
          value:
            companies.length > 0
              ? companies.map((c) => (
                  <div key={c.businessId}>
                    {getCompanyFullName(c.name, c.businessId, t) +
                      ' / ' +
                      t('admin:company.publish') +
                      ' ' +
                      (c.publish ? t('common:yes') : t('common:no'))}
                  </div>
                ))
              : '-'
        }
      ])
    }
  }, [account, accessToken, companies, roles, t])

  return (
    <div style={{ marginTop: '2.5rem' }}>
      <KeyValuePairs items={accountInfo.concat(tokenInfo).concat(companyInfo)} variant={KeyValuePairVariant.big} />
      <Link
        className="hiddenLink"
        to={'https://jwt.ms/#access_token=' + accessToken}
        target={'_blank'}
        rel={'noopener noreferrer nofollow'}
      >
        debug token on JWT.ms
      </Link>
    </div>
  )
}

export default UserInfo
