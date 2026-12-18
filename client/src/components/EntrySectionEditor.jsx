import { useState } from 'react'
import { Button, Stack } from '@mui/material'
import { Add } from '@mui/icons-material'
import { usePortfolio } from '../hooks/usePortfolio'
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
  getItemName
}) {
  const { dispatch } = usePortfolio()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [itemToDelete, setItemToDelete] = useState(null)

  function openAddDialog() {
    setEditingId(null)
    setValues(emptyValues)
    setErrors({})
    setDialogOpen(true)
  }

  function openEditDialog(item) {
    setEditingId(item.id)
    setValues(toFormValues(item))
    setErrors({})
    setDialogOpen(true)
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit() {
    const newErrors = validate(values)
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return newErrors
    }

    const item = { ...toItem(values), id: editingId ?? crypto.randomUUID() }
    dispatch({
      type: editingId ? 'UPDATE_ITEM' : 'ADD_ITEM',
      payload: { section, item }
    })
    setDialogOpen(false)
    return newErrors
  }

  function confirmDelete() {
    dispatch({ type: 'REMOVE_ITEM', payload: { section, id: itemToDelete.id } })
    setItemToDelete(null)
  }

  return (
    <>
      {items.length > 0 && (
        <Stack direction="row" sx={{ justifyContent: 'flex-end', mb: 2 }}>
          <Button variant="contained" startIcon={<Add />} onClick={openAddDialog}>
            Add {itemName}
          </Button>
        </Stack>
      )}

      <EntryList
        items={items}
        renderItem={renderItem}
        getItemName={getItemName}
        onEdit={openEditDialog}
        onDelete={setItemToDelete}
        emptyMessage={`No ${itemName} entries yet.`}
        addLabel={`Add ${itemName}`}
        onAdd={openAddDialog}
      />

      <FormDialog
        open={dialogOpen}
        title={`${editingId ? 'Edit' : 'Add'} ${itemName}`}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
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
      />
    </>
  )
}