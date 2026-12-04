import { Container, Typography } from '@mui/material'

function App() {
  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1">
        Student Portfolio Builder
      </Typography>
      <Typography variant="body1">
        Project setup is complete.
      </Typography>
    </Container>
  )
}

export default App