import { Box, Chip, Grid, Link, Stack, Typography } from '@mui/material'
import { ProfileAvatar } from './ProfileAvatar'
import { ProjectCard } from './ProjectCard'

function formatYears(startYear, endYear) {
  return `${startYear} – ${endYear ?? 'Present'}`
}

function PreviewSection({ title, headingComponent, children }) {
  return (
    <Box component="section" sx={{ mb: 4 }}>
      <Typography
        variant="h5"
        component={headingComponent}
        sx={{ mb: 2, pb: 1, borderBottom: 2, borderColor: 'primary.main', fontWeight: 700 }}
      >
        {title}
      </Typography>
      {children}
    </Box>
  )
}

export function PortfolioPreview({ portfolio, embedded = false }) {
  const { profile, skills, education, projects, links } = portfolio
  const heading = (level) => `h${embedded ? level + 1 : level}`

  return (
    <Box component="article">
    <Stack spacing={1} sx={{ alignItems: 'center', textAlign: 'center', mb: 4 }}>
        <ProfileAvatar fullName={profile.fullName} photoUrl={profile.photoUrl} />
        <Typography variant="h4" component={heading(1)} sx={{ fontWeight: 700 }}>
          {profile.fullName || 'Your name'}
        </Typography>
        {profile.headline && (
          <Typography variant="subtitle1" component="p" color="primary">
            {profile.headline}
          </Typography>
        )}
        {(profile.location || profile.email) && (
          <Typography variant="body2" color="text.secondary">
            {profile.location}
            {profile.location && profile.email && ' · '}
            {profile.email && <Link href={`mailto:${profile.email}`}>{profile.email}</Link>}
          </Typography>
        )}
        {links.length > 0 && (
          <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            {links.map((link) => (
              <Link key={link.id} href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </Link>
            ))}
          </Stack>
        )}
      </Stack>

      {profile.bio && (
        <PreviewSection title="About" headingComponent={heading(2)}>
          <Typography>{profile.bio}</Typography>
        </PreviewSection>
      )}

      {skills.length > 0 && (
        <PreviewSection title="Skills" headingComponent={heading(2)}>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {skills.map((skill) => (
              <Chip key={skill.id} label={`${skill.name} · ${skill.level}`} color="primary" variant="outlined" />
            ))}
          </Stack>
        </PreviewSection>
      )}

      {projects.length > 0 && (
        <PreviewSection title="Projects" headingComponent={heading(2)}>
          <Grid container spacing={2}>
            {projects.map((project) => (
              <Grid key={project.id} size={embedded ? { xs: 12, sm: 6 } : { xs: 12, sm: 6, lg: 4 }}>
                <ProjectCard project={project} headingComponent={heading(3)} />
              </Grid>
            ))}
          </Grid>
        </PreviewSection>
      )}

      {education.length > 0 && (
        <PreviewSection title="Education" headingComponent={heading(2)}>
          <Stack spacing={2}>
            {education.map((entry) => (
              <Box key={entry.id}>
                <Typography variant="subtitle1" component={heading(3)} sx={{ fontWeight: 700 }}>
                  {entry.institution}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {entry.field} · {formatYears(entry.startYear, entry.endYear)}
                </Typography>
                {entry.description && <Typography variant="body2">{entry.description}</Typography>}
              </Box>
            ))}
          </Stack>
        </PreviewSection>
      )}
    </Box>
  )
}