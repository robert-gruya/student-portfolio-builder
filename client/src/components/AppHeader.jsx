import { useState } from 'react'
import { Link as RouterLink, NavLink } from 'react-router'
import { AppBar, Box, Button, IconButton, Menu, MenuItem, Toolbar, Typography } from '@mui/material'
import { Menu as MenuIcon } from '@mui/icons-material'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Editor', to: '/editor' },
  { label: 'Preview', to: '/preview' },
  { label: 'Import & Export', to: '/data' }
]

export function AppHeader() {
  const [menuAnchor, setMenuAnchor] = useState(null)
  const menuOpen = Boolean(menuAnchor)

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none', fontWeight: 700 }}
        >
          Portfolio Builder
        </Typography>

        <Box
          component="nav"
          aria-label="Main navigation"
          sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}
        >
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.to === '/'}
              color="inherit"
              sx={{ '&.active': { bgcolor: 'rgba(255, 255, 255, 0.2)', fontWeight: 700 } }}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        <IconButton
          color="inherit"
          aria-label="Open navigation menu"
          aria-controls={menuOpen ? 'navigation-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={menuOpen}
          onClick={(event) => setMenuAnchor(event.currentTarget)}
          sx={{ display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        <Menu
          id="navigation-menu"
          anchorEl={menuAnchor}
          open={menuOpen}
          onClose={() => setMenuAnchor(null)}
        >
          {NAV_ITEMS.map((item) => (
            <MenuItem
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuAnchor(null)}
            >
              {item.label}
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </AppBar>
  )
}