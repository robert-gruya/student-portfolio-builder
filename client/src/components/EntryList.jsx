import { IconButton, List, ListItem, Stack } from '@mui/material'
import { Delete, Edit } from '@mui/icons-material'
import { EmptyState } from './EmptyState'
import { MoveButtons } from './MoveButtons'

export function EntryList({
  section,
  items,
  renderItem,
  getItemName,
  onEdit,
  onDelete,
  onMove,
  isMoving = false,
  canMove = true,
  emptyMessage,
  addLabel,
  onAdd
}) {
  if (items.length === 0) {
    return <EmptyState message={emptyMessage} actionLabel={addLabel} onAction={onAdd} />
  }

  return (
    <List disablePadding>
      {items.map((item, index) => (
        <ListItem
          key={item.id}
          divider
          sx={{ pr: canMove ? 22 : 12 }}
          secondaryAction={
            <Stack direction="row">
              {canMove && (
                <MoveButtons
                  section={section}
                  id={item.id}
                  name={getItemName(item)}
                  index={index}
                  count={items.length}
                  disabled={isMoving}
                  onMove={onMove}
                />
              )}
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