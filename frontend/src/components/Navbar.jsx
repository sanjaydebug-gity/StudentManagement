import { Link, useNavigate } from 'react-router-dom'
import { logoutStudent } from '../services/StudentApi'
import socket from '../services/socket'

function Navbar({ onLogout }) {
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            await logoutStudent()
        } finally {
            socket.disconnect()
            onLogout()
            navigate('/login')
        }
    }

    return(
        <nav className='flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-8'>
            <Link to='/' className='text-base font-bold tracking-tight text-slate-900 sm:text-lg'>
                Student Management
            </Link>
            <div className='flex items-center gap-3 text-sm sm:gap-6'>
                <Link to='/' className='font-medium text-slate-600 transition hover:text-sky-700'>Dashboard</Link>
                <Link to='/students' className='font-medium text-slate-600 transition hover:text-sky-700'>Students</Link>
                <Link to='/about' className='hidden font-medium text-slate-600 transition hover:text-sky-700 sm:inline'>About</Link>
                <button
                    type='button'
                    onClick={handleLogout}
                    className='rounded-lg border border-slate-200 px-3 py-2 font-medium text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700'
                >
                    Sign out
                </button>
            </div>
        </nav>
    )
}

export default Navbar