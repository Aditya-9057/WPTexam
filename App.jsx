import React, { useState, useEffect } from 'react'
import './App.css'
import { getLaptops, createLaptop, deleteLaptop } from './api'
import LaptopForm from './Components/LaptopForm'
import LaptopList from './Components/LaptopList'

function App() {
  const [laptops, setLaptops] = useState([])

  const load = async () => {
    try {
      const data = await getLaptops()
      setLaptops(data)
    } catch (err) {
      alert(" Failed to load laptops")
    }
  }

  useEffect(() => { load() }, [])

  const handleCreate = async (laptop) => {
    try {
      await createLaptop(laptop)
      await load()
    } catch (err) {
      alert("Failed to add laptop")
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteLaptop(id)
      await load()
    } catch (err) {
      alert("Failed to delete laptop")
    }
  }

  return (
    <div className="app-container">
      <h1>Laptop Inventory Management</h1>
      <LaptopForm onSubmit={handleCreate} />
      <hr />
      <h2>All Laptops</h2>
      <LaptopList laptops={laptops} onDelete={handleDelete} />
    </div>
  )
}

export default App
