import { Company } from './Company'

export interface MeResource {
  data: {
    companies: Company[]
    roles?: string[]
  }
}
