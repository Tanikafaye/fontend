import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/home/home"
import Care from "./pages/้้้home2/home2"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/care" element={<Care />} />

      </Routes>
    </>
  )
}

export default App