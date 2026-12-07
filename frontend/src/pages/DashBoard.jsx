import StudentForm from '../components/StudentForm'
import { useState, useEffect } from 'react'
import RegisterCard from '../components/RegisterCard'

const DashBoard = () => {
  const [students, setstudents] = useState([])
  useEffect(() => {
    document.title = `Student Count: ${students.length}`
  }, [students])

  const addStudent = (student) => {
    setstudents([...students, student])
  }

  return (
    <div className='flex-1 p-6 flex flex-col gap-6'>
      <h1 className='text-xl font-semibold tracking-tight'>Dashboard</h1>
      <h3 className='text-sm px-2.5 py-1 rounded-full'>
        Student count: {students.length}
      </h3>
      <div className='flex flex-wrap items-start gap-6'>
        <StudentForm addOn={addStudent} />
        <div className='flex flex-col gap-3'>
          {students.map((s, index) => (<RegisterCard key={index} {...s} />))}
        </div>
      </div>
    </div>
  )
}

export default DashBoard