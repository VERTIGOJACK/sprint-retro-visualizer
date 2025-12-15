import { useState } from "react"

function JsonDropArea({ onLoad }: { onLoad: (data: any) => void }) {
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(false)
    setError(null)

    const file = e.dataTransfer.files[0]
    if (!file) return

    if (!file.name.endsWith(".json")) {
      setError("Please drop a JSON file")
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string)
        onLoad(parsed)
      } catch {
        setError("Invalid JSON file")
      }
    }

    reader.readAsText(file)
  }

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDragEnter={() => setDragging(true)}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      style={{
        border: "2px dashed #aaa",
        borderRadius: 8,
        padding: 24,
        textAlign: "center",
        background: dragging ? "#f0f0f0" : "white"
      }}
    >
      <strong>Drop JSON file here</strong>
      <br />
      <small>from ADO history export - naming convention : Retrospective xxxx - xxxx </small>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  )
}

export default JsonDropArea