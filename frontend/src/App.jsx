import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import { Route,Routes } from 'react-router-dom'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import  Help from './components/Help'
import Login from './pages/Login'
import Crash from './pages/Crash'
import Register from './pages/Register'
import Profile from './pages/Profile'
import AiChat from './components/AiChat'

const App = () => {
  
  return (
    <div>
      <Navbar/>
      <div className='flex '>
        <Sidebar/>
        <Routes>
          <Route path='/' element={<DashBoard/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/students' element={<Students/>}/>
          <Route path='/settings' element={<Settings/>}/>
          <Route path='/help' element={<Help/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/crash' element={<Crash/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/profile' element={<Profile/>}/>
          <Route path='/ai' element={<AiChat/>}/>
        </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App