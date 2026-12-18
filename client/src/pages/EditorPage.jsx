import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  Grid, ListItemText, Paper, Tab, Tabs, ToggleButton, ToggleButtonGroup, Typography, useMediaQuery
} from '@mui/material'
import { usePortfolio } from '../hooks/usePortfolio'
import { EmptyState } from '../components/EmptyState'
import { PortfolioPreview } from '../components/PortfolioPreview'
import { TabPanel } from '../components/TabPanel'
import { ProfileForm } from '../components/ProfileForm'
import { SkillsEditor } from '../components/SkillsEditor'
import { EntrySectionEditor } from '../components/EntrySectionEditor'
import { EducationForm } from '../components/EducationForm'
import { ProjectForm } from '../components/ProjectForm'
import { LinkForm } from '../components/LinkForm'
import { ThemePicker } from '../components/ThemePicker'
import { validateEducation, validateLink, validateProject } from '../utils/validation'
import {
  EMPTY_EDUCATION_VALUES, EMPTY_LINK_VALUES, EMPTY_PROJECT_VALUES,
  toEducationItem, toEducationValues, toLinkItem, toLinkValues, toProjectItem, toProjectValues
} from '../utils/formValues'

const TABS = ['Profile', 'Skills', 'Education', 'Projects', 'Links', 'Appearance']

export function EditorPage() {
  const { portfolio, dispatch, saveError } = usePortfolio()
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState(0)
  const [mobileView, setMobileView] = useState('edit')
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'), { noSsr: true })

  if (!portfolio) {
    return (
      <>
        <title>Editor | Student Portfolio Builder</title>
        <Typography variant="h4" component="h1" gutterBottom>
          Editor
        </Typography>
        <EmptyState
          message="There is no portfolio yet. Start with sample data or with an empty portfolio."
          actionLabel="Go to the home page"
          onAction={() => navigate('/')}
        />
      </>
    )
  }

  const editor = (
    <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
      <Tabs
        value={selectedTab}
        onChange={(event, value) => setSelectedTab(value)}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="Editor sections"
        sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
      >
        {TABS.map((label, index) => (
          <Tab key={label} label={label} id={`editor-tab-${index}`} aria-controls={`editor-tabpanel-${index}`} />
        ))}
      </Tabs>

      <TabPanel value={selectedTab} index={0}>
        <ProfileForm
          profile={portfolio.profile}
          onChange={(changes) => dispatch({ type: 'UPDATE_PROFILE', payload: changes })}
        />
      </TabPanel>

      <TabPanel value={selectedTab} index={1}>
        <SkillsEditor
          skills={portfolio.skills}
          onAdd={(item) => dispatch({ type: 'ADD_ITEM', payload: { section: 'skills', item } })}
          onRemove={(id) => dispatch({ type: 'REMOVE_ITEM', payload: { section: 'skills', id } })}
        />
      </TabPanel>

      <TabPanel value={selectedTab} index={2}>
        <EntrySectionEditor
          section="education"
          items={portfolio.education}
          itemName="education"
          emptyValues={EMPTY_EDUCATION_VALUES}
          toFormValues={toEducationValues}
          toItem={toEducationItem}
          validate={validateEducation}
          FormComponent={EducationForm}
          getItemName={(entry) => entry.institution}
          renderItem={(entry) => (
            <ListItemText
              primary={entry.institution}
              secondary={`${entry.field} · ${entry.startYear} – ${entry.endYear ?? 'Present'}`}
            />
          )}
        />
      </TabPanel>

      <TabPanel value={selectedTab} index={3}>
        <EntrySectionEditor
          section="projects"
          items={portfolio.projects}
          itemName="project"
          emptyValues={EMPTY_PROJECT_VALUES}
          toFormValues={toProjectValues}
          toItem={toProjectItem}
          validate={validateProject}
          FormComponent={ProjectForm}
          getItemName={(project) => project.title}
          renderItem={(project) => (
            <ListItemText
              primary={project.title}
              secondary={project.technologies.join(', ') || project.description}
            />
          )}
        />
      </TabPanel>

      <TabPanel value={selectedTab} index={4}>
        <EntrySectionEditor
          section="links"
          items={portfolio.links}
          itemName="link"
          emptyValues={EMPTY_LINK_VALUES}
          toFormValues={toLinkValues}
          toItem={toLinkItem}
          validate={validateLink}
          FormComponent={LinkForm}
          getItemName={(link) => link.label}
          renderItem={(link) => <ListItemText primary={link.label} secondary={link.url} />}
        />
      </TabPanel>

      <TabPanel value={selectedTab} index={5}>
        <ThemePicker
          theme={portfolio.theme}
          onChange={(changes) => dispatch({ type: 'SET_THEME', payload: changes })}
        />
      </TabPanel>

      <Typography
        variant="body2"
        role="status"
        color={saveError ? 'error' : 'text.secondary'}
        sx={{ mt: 3 }}
      >
        {saveError
          ? 'Changes could not be saved. Export a backup from the Import & Export page.'
          : 'All changes saved'}
      </Typography>
    </Paper>
  )

  const preview = (
    <Paper variant="outlined" component="section" aria-label="Live preview" sx={{ p: { xs: 2, sm: 3 } }}>
      <PortfolioPreview portfolio={portfolio} embedded />
    </Paper>
  )

  return (
    <>
      <title>Editor | Student Portfolio Builder</title>
      <Typography variant="h4" component="h1" gutterBottom>
        Editor
      </Typography>

      {isDesktop ? (
        <Grid container spacing={3}>
          <Grid size={6}>{editor}</Grid>
          <Grid size={6}>{preview}</Grid>
        </Grid>
      ) : (
        <>
          <ToggleButtonGroup
            exclusive
            fullWidth
            value={mobileView}
            onChange={(event, value) => value && setMobileView(value)}
            aria-label="Show the editor or the preview"
            sx={{ mb: 2 }}
          >
            <ToggleButton value="edit">Edit</ToggleButton>
            <ToggleButton value="preview">Preview</ToggleButton>
          </ToggleButtonGroup>
          {mobileView === 'edit' ? editor : preview}
        </>
      )}
    </>
  )
}