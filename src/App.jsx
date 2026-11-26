import React, { useState } from 'react'
import ProductList from './ProductList'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import Navbar from './Navbar'

const App = () => {
  const[search,setSearch] = useState("")
  return (
    <>
      <Navbar setSearch={setSearch} />
      <ProductList search = {search} />
    </>
  )
}

export default App