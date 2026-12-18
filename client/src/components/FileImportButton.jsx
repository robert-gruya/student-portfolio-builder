import { useRef } from 'react'
import { Button } from '@mui/material'
import { UploadFile } from '@mui/icons-material'

export function FileImportButton({ onFileSelected, disabled }) {
  const inputRef = useRef(null)

  function handleChange(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (file) {
      onFileSelected(file)
    }
  }

  return (
    <>
      <Button
        variant="contained"
        startIcon={<UploadFile />}
        onClick={() => inputRef.current.click()}
        disabled={disabled}
      >
        Choose JSON file
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept=".json,application/json"
        hidden
        onChange={handleChange}
      />
    </>
  )
}