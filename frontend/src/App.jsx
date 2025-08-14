import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Home from './components/Home'
import Add from './components/Add'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
       <Route path='/Login' element={<Login/>}></Route>
        <Route path='/Add' element={<Add/>}></Route>

    </Routes>

    </>
  )
}

export default App
