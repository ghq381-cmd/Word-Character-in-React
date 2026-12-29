
import { useState } from 'react'
import './App.css'

function App() {

  const [text, setText] = useState("")

  return (
    <>
      <div className="main-container">

        <div className="container">

          <h1>Word & Character Counter</h1>

          <textarea
            placeholder="Write something here..."
            onChange={(e) => setText(e.target.value)}
          ></textarea>

          <div className="button">

            <p>Words: {text.trim() === "" ? 0 : text.trim().split(/\s+/).length}</p>

            <p>Characters: {text.length}</p>

          </div>

        </div>

      </div>
    </>
  )
}

export default App
