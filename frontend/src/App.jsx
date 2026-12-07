import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import { Route, Routes } from 'react-router-dom'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import Help from './components/Help'
import Login from './pages/Login'
import Crash from './pages/Crash'
import Register from './pages/Register'

const App = () => {
  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />
      <div className='flex flex-1'>
        <Sidebar />
        <main className='flex-1 min-w-0'>
          <Routes>
            <Route path='/' element={<DashBoard />} />
            <Route path='/about' element={<About />} />
            <Route path='/students' element={<Students />} />
            <Route path='/settings' element={<Settings />} />
            <Route path='/help' element={<Help />} />
            <Route path='/login' element={<Login />} />
            <Route path='/crash' element={<Crash />} />
            <Route path='/register' element={<Register />} />
            <Route path='*' element={<div className='p-6 text-muted-foreground'>Page not found.</div>} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default App