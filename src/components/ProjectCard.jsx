import { Button, Card, CardActions, CardContent, Chip, Stack, Typography } from '@mui/material'

export function ProjectCard({ project, headingComponent = 'h3' }) {
  const hasLinks = project.liveUrl || project.repoUrl

  return (
    <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component={headingComponent} gutterBottom>
          {project.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {project.description}
        </Typography>
        {project.technologies.length > 0 && (
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {project.technologies.map((technology, index) => (
              <Chip key={`${technology}-${index}`} label={technology} size="small" />
            ))}
          </Stack>
        )}
      </CardContent>

      {hasLinks && (
        <CardActions>
          {project.liveUrl && (
            <Button
              size="small"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live version of ${project.title} (opens in a new tab)`}
            >
              Live
            </Button>
          )}
          {project.repoUrl && (
            <Button
              size="small"
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Code of ${project.title} (opens in a new tab)`}
            >
              Code
            </Button>
          )}
        </CardActions>
      )}
    </Card>
  )
}