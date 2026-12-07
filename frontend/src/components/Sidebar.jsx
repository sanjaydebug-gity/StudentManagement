import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-48 bg-sky-100 py-2 px-4 flex flex-col min-h-full'>
      <p className='text-lg font-semibold mt-4'>Menu</p>
      <Link to='/' className='mt-2  cursor-pointer hover:text-blue-500 hover:text-xl'>Dashboard</Link>
      <Link to='/students' className='mt-2 cursor-pointer hover:text-blue-500 hover:text-xl'>Students</Link>
      <Link to='/about' className='mt-2 cursor-pointer hover:text-blue-500 hover:text-xl'>About</Link>
      <Link to='/settings' className='mt-2 cursor-pointer hover:text-blue-500 hover:text-xl'>Settings</Link>
      <Link to='/crash' className='mt-2 cursor-pointer hover:text-blue-500 hover:text-xl'>Crash test</Link>

    </div>
  )
}

export default Sidebar