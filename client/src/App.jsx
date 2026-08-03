import { useState } from 'react'
import './App.css'
import {Routes, Route} from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path ="/register" element={<Register/>}/>
    </Routes>
  )
}

export default App
