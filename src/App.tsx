import { BrowserRouter as Router } from "react-router-dom"
import AppRoutes from "./routes/AppRoutes"
import "./App.css"
import type React from "react"

function App(): React.JSX.Element {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <AppRoutes />
      </div>
    </Router>
  )
}

export default App
