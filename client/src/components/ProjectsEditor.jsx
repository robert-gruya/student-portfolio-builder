import { useState } from 'react'
import { Alert, Button, ListItemText, MenuItem, Pagination, Stack, TextField, Typography } from '@mui/material'
import { EntrySectionEditor } from './EntrySectionEditor'
import { ProjectForm } from './ProjectForm'
import { LoadingState } from './LoadingState'
import { ErrorState } from './ErrorState'
import { PROJECTS_PAGE_SIZE, useProjectSearch } from '../hooks/useProjectSearch'
import { validateProject } from '../utils/validation'
import { EMPTY_PROJECT_VALUES, toProjectItem, toProjectValues } from '../utils/formValues'

const SORT_OPTIONS = [
  { value: 'position', label: 'My order' },
  { value: 'title', label: 'Title (A–Z)' },
  { value: 'newest', label: 'Newest first' }
]

export function ProjectsEditor({ projects }) {
  const [search, setSearch] = useState('')
  const [technology, setTechnology] = useState('')
  const [sort, setSort] = useState('position')
  const [page, setPage] = useState(1)

  const isSearchMode = search.trim() !== '' || technology !== '' || sort !== 'position'
  const { result, isLoading, error, refresh } = useProjectSearch(
    { search: search.trim(), technology, sort, page },
    isSearchMode
  )

  const technologies = [...new Set(projects.flatMap((project) => project.technologies))].sort((a, b) =>
    a.localeCompare(b)
  )
  const pageCount = result ? Math.max(1, Math.ceil(result.total / PROJECTS_PAGE_SIZE)) : 1

  function changeFilter(setter) {
    return (event) => {
      setter(event.target.value)
      setPage(1)
    }
  }

  function clearSearch() {
    setSearch('')
    setTechnology('')
    setSort('position')
    setPage(1)
  }

  const editor = (
    <EntrySectionEditor
      section="projects"
      items={projects}
      visibleItems={isSearchMode ? result?.data ?? [] : projects}
      canMove={!isSearchMode}
      onChanged={isSearchMode ? refresh : undefined}
      emptyMessage={isSearchMode ? 'No projects match your search.' : undefined}
      itemName="project"
      emptyValues={EMPTY_PROJECT_VALUES}
      toFormValues={toProjectValues}
      toItem={toProjectItem}
      validate={validateProject}
      FormComponent={ProjectForm}
      getItemName={(project) => project.title}
      renderItem={(project) => (
        <ListItemText primary={project.title} secondary={project.technologies.join(', ') || project.description} />
      )}
    />
  )

  return (
    <>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          label="Search projects"
          value={search}
          onChange={changeFilter(setSearch)}
          helperText="Searches the title and the description"
          size="small"
          fullWidth
        />
        <TextField
          select
          label="Technology"
          value={technology}
          onChange={changeFilter(setTechnology)}
          size="small"
          sx={{ minWidth: 170 }}
        >
          <MenuItem value="">All technologies</MenuItem>
          {technologies.map((name) => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </TextField>
        <TextField select label="Sort" value={sort} onChange={changeFilter(setSort)} size="small" sx={{ minWidth: 170 }}>
          {SORT_OPTIONS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      {!isSearchMode && editor}

      {isSearchMode && (
        <>
          <Alert
            severity="info"
            sx={{ mb: 2 }}
            action={
              <Button color="inherit" size="small" onClick={clearSearch}>
                Clear
              </Button>
            }
          >
            Clear the search and choose "My order" to rearrange your projects.
          </Alert>

          {error && <ErrorState message={error} onRetry={refresh} />}
          {!error && !result && <LoadingState message="Searching projects…" />}

          {!error && result && (
            <>
              {editor}
              <Stack spacing={1} sx={{ mt: 2, alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary" role="status">
                  {isLoading ? 'Searching…' : `${result.total} project(s) found`}
                </Typography>
                {pageCount > 1 && (
                  <Pagination
                    count={pageCount}
                    page={page}
                    onChange={(event, value) => setPage(value)}
                    color="primary"
                  />
                )}
              </Stack>
            </>
          )}
        </>
      )}
    </>
  )
}