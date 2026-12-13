import { createContext, useContext, useEffect } from 'react'
import { themeToCssVars } from './index.js'

const ThemeContext = createContext(null)
export const useTheme = () => useContext(ThemeContext)

/**
 * Applica un tema a tutto il sottoalbero tramite variabili CSS.
 * Per il sito definitivo basterà caricare l'oggetto tema (es. da JSON) e passarlo qui.
 */
export default function ThemeScope({ theme, children }) {
  useEffect(() => {
    document.body.style.background = theme.colors.bg
    return () => { document.body.style.background = '' }
  }, [theme])
  return (
    <ThemeContext.Provider value={theme}>
      <div style={themeToCssVars(theme)} className="min-h-screen bg-bg font-body text-ink">
        {children}
      </div>
    </ThemeContext.Provider>
  )
}
