export type Branch = {
  _id: string
  code: string
  name: string
  address: string
  phone: string
  status: 'active' | 'inactive'
}

export type Customer = {
  _id: string
  code: string
  name: string
  mobile: string
  email: string
  address: string
  status: 'active' | 'inactive'
  branchId: string
}