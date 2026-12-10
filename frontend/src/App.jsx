import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import About from './components/About'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Settings from './components/Settings'
import Sidebar from './components/Sidebar'
import Students from './components/Students'
import Help from './components/Help'
import Crash from './pages/Crash'
import DashBoard from './pages/DashBoard'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Register from './pages/Register'
import AiChat from './components/AiChat'
import { clearAuthToken, getCurrentUser } from './services/StudentApi'

const App = () => {
  const [authStatus, setAuthStatus] = useState('loading')

  useEffect(() => {
    let isMounted = true
    getCurrentUser()
      .then(() => {
        if (isMounted) setAuthStatus('authenticated')
      })
      .catch(() => {
        if (isMounted) setAuthStatus('unauthenticated')
      })

    return () => {
      isMounted = false
    }
  }, [])

  if (authStatus === 'loading') {
    return (
      <div className='grid min-h-screen place-items-center bg-slate-50 text-sm text-slate-500'>
        Checking your session...
      </div>
    )
  }

  if (authStatus === 'unauthenticated') {
    return (
      <Routes>
        <Route
          path='/login'
          element={<Login onLogin={() => setAuthStatus('authenticated')} />}
        />
        <Route path='/register' element={<Register />} />
        <Route path='*' element={<Navigate to='/login' replace />} />
      </Routes>
    )
  }

  return (
    <div className='flex min-h-screen flex-col bg-slate-50'>
      <Navbar
        onLogout={() => {
          clearAuthToken()
          setAuthStatus('unauthenticated')
        }}
      />
      <div className='flex flex-1'>
        <Sidebar />
        <main className='min-w-0 flex-1'>
          <Routes>
            <Route path='/' element={<DashBoard />} />
            <Route path='/students' element={<Students />} />
            <Route path='/ai' element={<AiChat />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/about' element={<About />} />
            <Route path='/settings' element={<Settings />} />
            <Route path='/help' element={<Help />} />
            <Route path='/crash' element={<Crash />} />
            <Route path='/login' element={<Navigate to='/' replace />} />
            <Route path='/register' element={<Navigate to='/' replace />} />
            <Route path='*' element={<div className='p-6 text-muted-foreground'>Page not found.</div>} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default App
