import { Box, FormControl, FormLabel, Stack, ToggleButton, ToggleButtonGroup } from '@mui/material'
import { FONTS, PALETTES } from '../theme/themeOptions'

export function ThemePicker({ theme, onChange, disabled = false }) {
  return (
    <Stack spacing={4}>
      <FormControl>
        <FormLabel id="palette-label" sx={{ mb: 1 }}>
          Colour palette
        </FormLabel>
        <ToggleButtonGroup
          exclusive
          disabled={disabled}
          value={theme.palette}
          onChange={(event, value) => value && onChange({ palette: value })}
          aria-labelledby="palette-label"
          sx={{ flexWrap: 'wrap' }}
        >
          {Object.entries(PALETTES).map(([key, palette]) => (
            <ToggleButton key={key} value={key}>
              <Box
                component="span"
                aria-hidden="true"
                sx={{ width: 16, height: 16, borderRadius: '50%', bgcolor: palette.main, mr: 1 }}
              />
              {palette.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </FormControl>

      <FormControl>
        <FormLabel id="font-label" sx={{ mb: 1 }}>
          Typography
        </FormLabel>
        <ToggleButtonGroup
          exclusive
          disabled={disabled}
          value={theme.font}
          onChange={(event, value) => value && onChange({ font: value })}
          aria-labelledby="font-label"
          sx={{ flexWrap: 'wrap' }}
        >
          {Object.entries(FONTS).map(([key, font]) => (
            <ToggleButton key={key} value={key} sx={{ fontFamily: font.family }}>
              {font.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </FormControl>
    </Stack>
  )
}