import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={}/>
          <Route path="*" element={} /> /* page not found */
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
