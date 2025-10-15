import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Kids from './Kids'
import Fashion from './Fashion'
import Electronics from './Electronics'

const Master = () => {
  return (
    <div>
       
        <Link to ="/fashion">Fashion</Link>&nbsp;
        <Link to ="/kids">Kids</Link>&nbsp;
         <Link to="/electronics">Electronics</Link>&nbsp;
      <Routes>
        
        <Route path='/fashion' element={<Fashion></Fashion>}></Route>
        <Route path='/kids'element={<Kids></Kids>}></Route>
        <Route path='/electronics' element={<Electronics></Electronics>}></Route>
      </Routes>
    </div>
  )
}

export default Master
