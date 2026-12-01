import { useEffect, useState } from 'react'
import { getHeaders, HttpClient } from '../../HttpClient'
import { RulesetResource, RulesetType } from '../../types/Ruleset'
import { parseJwt } from '../../util/jwt'
import { useMsal } from '@azure/msal-react'
import { useAuthProfile } from '../../hooks/auth'
import { getUniqueValues } from '../../util/array'

export const useCompanyRulesFetch = (
  selectedBusinessId: string | undefined,
  accessToken: string | null,
  ready: boolean
) => {
  const [validationRules, setValidationRules] = useState<RulesetResource[]>([])
  const [conversionRules, setConversionRules] = useState<RulesetResource[]>([])
  const [formats, setFormats] = useState<string[]>([])
  const [isFetchInProgress, setIsFetchInProgress] = useState<boolean>(false)
  const [loadedBusinessId, setLoadedBusinessId] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (!(ready && selectedBusinessId)) {
      return
    }
    // A response belongs to the company it was requested for. Once the selection changes, the cleanup marks it stale.
    let stale = false
    setValidationRules([])
    setConversionRules([])
    setFormats([])
    setLoadedBusinessId(undefined)
    setIsFetchInProgress(true)
    HttpClient.get(`/api/ui/rules?businessId=${selectedBusinessId}`, getHeaders(accessToken)).then(
      (response) => {
        if (stale) {
          return
        }
        setIsFetchInProgress(false)
        const companyRules = response.data as RulesetResource[]
        const availableValidationRules = companyRules.filter((rule) => rule.data.type === RulesetType.ValidationSyntax)
        setValidationRules(availableValidationRules)
        const availableConversionRules = companyRules.filter((rule) => rule.data.type === RulesetType.ConversionSyntax)
        setConversionRules(availableConversionRules)
        const availableFormats = getUniqueValues(availableValidationRules.map((rule) => rule.data.format)).sort()
        setFormats(availableFormats)
        setLoadedBusinessId(selectedBusinessId)
      },
      (error) => {
        if (!stale) {
          setIsFetchInProgress(false)
          setLoadedBusinessId(selectedBusinessId)
        }
        return Promise.reject(error)
      }
    )
    return () => {
      stale = true
    }
  }, [accessToken, ready, selectedBusinessId])

  return [formats, validationRules, conversionRules, isFetchInProgress, loadedBusinessId] as const
}

export const useRulesForFormat = (selectedFormat: string | undefined, availableRules: RulesetResource[]) => {
  const [rulesForFormat, setRulesForFormat] = useState<RulesetResource[]>([])

  useEffect(() => {
    if (selectedFormat) {
      setRulesForFormat(
        availableRules.filter((rule) => rule.data.format.toLowerCase() === selectedFormat.toLowerCase())
      )
    }
  }, [selectedFormat, availableRules])

  return [rulesForFormat] as const
}

export const useUserEmail = (accessToken: string | null) => {
  const { instance } = useMsal()
  const profile = useAuthProfile()
  const [email, setEmail] = useState<string>('')

  useEffect(() => {
    if (!accessToken) {
      return
    }
    // Set email from the profile or the token's claim, or if not found, from account's username
    const jwtObject = parseJwt(accessToken)
    const claimEmail = profile?.email ?? jwtObject?.email
    if (claimEmail) {
      setEmail(claimEmail)
    } else {
      const username = profile?.username ?? instance.getActiveAccount()?.username
      if (username?.includes('@') && !username.startsWith('@')) {
        setEmail(username)
      }
    }
  }, [accessToken, instance, profile])

  return [email] as const
}
