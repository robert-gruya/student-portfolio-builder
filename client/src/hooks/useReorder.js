import { useState } from 'react'
import { usePortfolio } from './usePortfolio'

export function moveButtonId(section, id, direction) {
  return `move-${section}-${id}-${direction}`
}

export function useReorder(section, items) {
  const { saveOrder, refresh } = usePortfolio()
  const [isMoving, setIsMoving] = useState(false)
  const [moveError, setMoveError] = useState('')

  async function moveEntry(id, direction) {
    const index = items.findIndex((item) => item.id === id)
    const target = direction === 'up' ? index - 1 : index + 1
    if (index < 0 || target < 0 || target >= items.length) return

    const ids = items.map((item) => item.id)
    const movedId = ids[index]
    ids[index] = ids[target]
    ids[target] = movedId

    setIsMoving(true)
    setMoveError('')

    try {
      await saveOrder(section, ids)

      let focusDirection = direction
      if (direction === 'up' && target === 0) focusDirection = 'down'
      if (direction === 'down' && target === ids.length - 1) focusDirection = 'up'

      requestAnimationFrame(() => {
        document.getElementById(moveButtonId(section, id, focusDirection))?.focus()
      })
    } catch (error) {
      if (error.status === 400 || error.status === 404) {
        setMoveError('The order could not be saved. The list was reloaded.')
        refresh()
      } else {
        setMoveError(error.message)
      }
    } finally {
      setIsMoving(false)
    }
  }

  return { moveEntry, isMoving, moveError, clearMoveError: () => setMoveError('') }
}