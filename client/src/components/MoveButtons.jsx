import { IconButton } from '@mui/material'
import { ArrowDownward, ArrowUpward } from '@mui/icons-material'
import { moveButtonId } from '../hooks/useReorder'

export function MoveButtons({ section, id, name, index, count, disabled = false, onMove }) {
  return (
    <>
      <IconButton
        id={moveButtonId(section, id, 'up')}
        aria-label={`Move ${name} up`}
        disabled={disabled || index === 0}
        onClick={() => onMove(id, 'up')}
      >
        <ArrowUpward />
      </IconButton>
      <IconButton
        id={moveButtonId(section, id, 'down')}
        aria-label={`Move ${name} down`}
        disabled={disabled || index === count - 1}
        onClick={() => onMove(id, 'down')}
      >
        <ArrowDownward />
      </IconButton>
    </>
  )
}