import { createTheme } from '@mui/material/styles'
import { PALETTES, FONTS, DEFAULT_THEME } from './themeOptions'

export function createAppTheme(themeChoice = DEFAULT_THEME) {
  const palette = PALETTES[themeChoice.palette] ?? PALETTES[DEFAULT_THEME.palette]
  const font = FONTS[themeChoice.font] ?? FONTS[DEFAULT_THEME.font]

  return createTheme({
    palette: {
      primary: { main: palette.main }
    },
    typography: {
      fontFamily: font.family,
      button: { textTransform: 'none' }
    },
    shape: { borderRadius: 10 }
  })
}