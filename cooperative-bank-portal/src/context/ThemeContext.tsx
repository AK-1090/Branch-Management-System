import { createContext, useContext, useState, } from 'react'
import type {ReactNode} from 'react'

// Define what our context contains
type ThemeContextType = {
  isDark: boolean
  toggleTheme: () => void
}

// Create the context
const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {}
})

// Provider component — wraps the whole app
export function ThemeProvider({ children }: { children: ReactNode }) {

  // Check localStorage for saved preference, default to light
  const [isDark, setIsDark] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  const toggleTheme = () => {
    setIsDark(prev => {
      const newTheme = !prev
      // Save preference to localStorage
      localStorage.setItem('theme', newTheme ? 'dark' : 'light')
      return newTheme
    })
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Custom hook — easy way to use theme in any component
export function useTheme() {
  return useContext(ThemeContext)
}