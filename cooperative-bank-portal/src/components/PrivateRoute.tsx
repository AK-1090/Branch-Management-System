import { Navigate } from 'react-router-dom'

type Props = {
  children: React.ReactNode
}

function PrivateRoute({ children }: Props) {
  const token = localStorage.getItem('token')

  // No token → redirect to login
  if (!token) {
    return <Navigate to="/login" replace />
  }

  // Token exists → show the page
  return <>{children}</>
}

export default PrivateRoute