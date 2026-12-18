import { IconButton, List, ListItem, Stack } from '@mui/material'
import { Delete, Edit } from '@mui/icons-material'
import { EmptyState } from './EmptyState'

export function EntryList({ items, renderItem, getItemName, onEdit, onDelete, emptyMessage, addLabel, onAdd }) {
  if (items.length === 0) {
    return <EmptyState message={emptyMessage} actionLabel={addLabel} onAction={onAdd} />
  }

  return (
    <List disablePadding>
      {items.map((item) => (
        <ListItem
          key={item.id}
          divider
          sx={{ pr: 12 }}
          secondaryAction={
            <Stack direction="row">
              <IconButton aria-label={`Edit ${getItemName(item)}`} onClick={() => onEdit(item)}>
                <Edit />
              </IconButton>
              <IconButton aria-label={`Delete ${getItemName(item)}`} onClick={() => onDelete(item)}>
                <Delete />
              </IconButton>
            </Stack>
          }
        >
          {renderItem(item)}
        </ListItem>
      ))}
    </List>
  )
}