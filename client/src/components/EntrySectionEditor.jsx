import { useState } from 'react'
import { Alert, Button, Snackbar, Stack } from '@mui/material'
import { Add } from '@mui/icons-material'
import { usePortfolio } from '../hooks/usePortfolio'
import { useReorder } from '../hooks/useReorder'
import { toFieldErrors } from '../utils/serverErrors'
import { EntryList } from './EntryList'
import { FormDialog } from './FormDialog'
import { ConfirmDialog } from './ConfirmDialog'

export function EntrySectionEditor({
  section,
  items,
  itemName,
  emptyValues,
  toFormValues,
  toItem,
  validate,
  FormComponent,
  renderItem,
  getItemName,
  visibleItems,
  canMove = true,
  onChanged,
  emptyMessage
}) {
  const { createEntry, updateEntry, deleteEntry, refresh } = usePortfolio()
  const { moveEntry, isMoving, moveError, clearMoveError } = useReorder(section, items)
  const listItems = visibleItems ?? items

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [isSaving, setIsSaving] = useState(false)
  const [dialogError, setDialogError] = useState('')
  const [itemToDelete, setItemToDelete] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [notice, setNotice] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  function openDialog(id, formValues) {
    setEditingId(id)
    setValues(formValues)
    setErrors({})
    setDialogError('')
    setDialogOpen(true)
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  function handleMissingEntry() {
    setDialogOpen(false)
    setItemToDelete(null)
    setNotice('This entry no longer exists. The list was reloaded.')
    refresh()
  }

  async function handleSubmit() {
    const clientErrors = validate(values)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length > 0) {
      return clientErrors
    }

    setIsSaving(true)
    setDialogError('')

    try {
      const data = toItem(values)
      if (editingId) {
        await updateEntry(section, editingId, data)
      } else {
        await createEntry(section, data)
      }
      setDialogOpen(false)
      setSuccessMessage('Changes saved')
      onChanged?.()
      return {}
    } catch (error) {
      if (error.status === 404) {
        handleMissingEntry()
        return {}
      }
      if (error.details) {
        const fieldErrors = toFieldErrors(error.details)
        setErrors(fieldErrors)
        return fieldErrors
      }
      setDialogError(error.message)
      return {}
    } finally {
      setIsSaving(false)
    }
  }

  async function confirmDelete() {
    setIsDeleting(true)

    try {
      await deleteEntry(section, itemToDelete.id)
      setSuccessMessage(`"${getItemName(itemToDelete)}" was deleted`)
      onChanged?.()
      setItemToDelete(null)
    } catch (error) {
      if (error.status === 404) {
        handleMissingEntry()
      } else {
        setItemToDelete(null)
        setNotice(error.message)
      }
    } finally {
      setIsDeleting(false)
    }
  }

  const errorMessage = notice || moveError

  return (
    <>
      {errorMessage && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          onClose={() => {
            setNotice('')
            clearMoveError()
          }}
        >
          {errorMessage}
        </Alert>
      )}

      {listItems.length > 0 && (
        <Stack direction="row" sx={{ justifyContent: 'flex-end', mb: 2 }}>
          <Button variant="contained" startIcon={<Add />} onClick={() => openDialog(null, emptyValues)}>
            Add {itemName}
          </Button>
        </Stack>
      )}

      <EntryList
        section={section}
        items={listItems}
        canMove={canMove}
        renderItem={renderItem}
        getItemName={getItemName}
        onEdit={(item) => openDialog(item.id, toFormValues(item))}
        onDelete={setItemToDelete}
        onMove={moveEntry}
        isMoving={isMoving}
        emptyMessage={emptyMessage ?? `No ${itemName} entries yet.`}
        addLabel={`Add ${itemName}`}
        onAdd={() => openDialog(null, emptyValues)}
      />

      <FormDialog
        open={dialogOpen}
        title={`${editingId ? 'Edit' : 'Add'} ${itemName}`}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
        isSaving={isSaving}
        error={dialogError}
      >
        <FormComponent values={values} errors={errors} onChange={handleChange} />
      </FormDialog>

      <ConfirmDialog
        open={itemToDelete !== null}
        title={`Delete ${itemName}?`}
        message={itemToDelete ? `"${getItemName(itemToDelete)}" will be removed from your portfolio.` : ''}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setItemToDelete(null)}
        busy={isDeleting}
      />

      <Snackbar open={successMessage !== ''} autoHideDuration={4000} onClose={() => setSuccessMessage('')}>
        <Alert severity="success" variant="filled" onClose={() => setSuccessMessage('')}>
          {successMessage}
        </Alert>
      </Snackbar>
    </>
  )
}