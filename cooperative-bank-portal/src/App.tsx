import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider, theme } from 'antd'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Customers from './pages/Customers'
import PrivateRoute from './components/PrivateRoute'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { getThemeConfig } from './theme/themeConfig'

// Themed wrapper — only for dashboard and customers
function ThemedRoutes() {
  const { isDark } = useTheme()
  return (
    <ConfigProvider theme={getThemeConfig(isDark)}>
      <Routes>
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/customers" element={
          <PrivateRoute>
            <Customers />
          </PrivateRoute>
        } />
      </Routes>
    </ConfigProvider>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <Routes>

          {/* Public routes — always light */}
          <Route path="/" element={<Navigate to="/login" />} />
          <Route
            path="/login"
            element={
              <ConfigProvider
                theme={{
                  algorithm: theme.defaultAlgorithm,
                  token: { colorPrimary: '#185FA5' }
                }}
              >
                <Login />
              </ConfigProvider>
            }
          />

          {/* Protected routes — follows dark/light theme */}
          <Route path="/*" element={<ThemedRoutes />} />

        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App