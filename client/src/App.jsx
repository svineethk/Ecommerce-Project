import { useState } from 'react'
import './App.css'
import ProductTable from './components/ProductTable/index.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Admin Dashboard</h1>
    <ProductTable/>
    </>
  )
}

export default App
