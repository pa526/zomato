import axios from "axios"
import { useEffect, useState } from "react"
import { Navigate, Outlet } from "react-router-dom"
import { API_URL } from "../config/api"

const AuthRoute = ({
  requiresAuth,
  authType = "user",
  loginPath = "/user/login",
}) => {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    let isMounted = true

    const checkAuthentication = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/v1/auth/${authType}`, {
          withCredentials: true,
        })

        if (isMounted) {
          setIsAuthenticated(Boolean(data.success))
        }
      } catch {
        if (isMounted) {
          setIsAuthenticated(false)
        }
      } finally {
        if (isMounted) {
          setIsCheckingAuth(false)
        }
      }
    }

    checkAuthentication()

    return () => {
      isMounted = false
    }
  }, [authType])

  if (isCheckingAuth) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-black text-sm text-white">
        Checking your session...
      </main>
    )
  }

  if (requiresAuth) {
    return isAuthenticated ? <Outlet /> : <Navigate to={loginPath} replace />
  }

  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />
}

export default AuthRoute
