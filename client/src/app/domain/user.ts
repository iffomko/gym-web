export interface User {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
}

export const defaultUser = (): User => ({
  id: 0,
  firstName: '',
  lastName: '',
  phone: '',
  password: ''
})
