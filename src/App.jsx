import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Applyjob from './Pages/Applyjob'
import Applications from './Pages/Applications'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/apply-job/:id' element={<Applyjob />}></Route>
         <Route path='/applications' element={<Applications/>}></Route>
      </Routes>
    </div>
  )
}

export default App