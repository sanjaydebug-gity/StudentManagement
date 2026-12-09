import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-48 bg-sky-100 py-2px px-4 flex flex-col h-screen'>
      <p className='text-lg font-semibold mt-4'>Menu</p>
      <Link to='/' className='mt-2  cursor-pointer hover:text-blue-500 hover:text-xl'>Dashboard</Link>
      <Link to='/students' className='mt-2 cursor-pointer hover:text-blue-500 hover:text-xl'>Students</Link>
      <Link to='/about' className='mt-2 cursor-pointer hover:text-blue-500 hover:text-xl'>About</Link>
      <Link to='/settings' className='mt-2 cursor-pointer hover:text-blue-500 hover:text-xl'>Settings</Link>
      <Link to='/crash' className='mt-2 cursor-pointer hover:text-blue-500 hover:text-xl'>Crash test</Link>
      <Link to='/ai' className='mt-2 cursor-pointer hover:text-blue-500 hover:text-xl'>AI Chat</Link>

    </div>
  )
}

export default Sidebar