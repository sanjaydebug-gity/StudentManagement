  import React from 'react'
  import StudentCard from '../components/StudentCard'
  import Counter from '../components/Counter'
  import UserInput from '../components/UserInput'
  // import { Login } from './Login'
  import RegisterCard from '../components/RegisterCard'
  import StudentForm from '../components/StudentForm'
  import {useState,useEffect} from 'react'
import { Heading3 } from 'lucide-react'

  const DashBoard = () => {
    const[students,setstudents]=useState([])
    useEffect(()=>{document.title=`Student Count: ${students.length}`},[students])
    const addStudent=(student)=>{
      setstudents([...students,student])
    }

    return (
      // <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 justify-between items-start gap-6 p-6'>
      //   <StudentCard Name="Pranav" RollNo="35" Course="MERN"/>
      //   <StudentCard Name="Prem" RollNo="36" Course="MERN"/>
      //   <StudentCard Name="Mathesh" RollNo="28" Course="MERN"/>
      //   <Counter/>
      //   <UserInput/>
      //   <Login/>
      <div className='flex-1 p-6 flex flex-col gap-6'>
          <h1 className='text-xl font-semibold tracking-tight'>Dashboard</h1>
          <h3 className='text-sm  px-2.5 py-1 rounded-full'>
            Student count: {students.length}</h3>
        <div className='flex flex-wrap items-start gap-6'>
          <StudentForm addOn={addStudent}/>
          <div className='flex flex-col gap-3'>
            {students.map((s,index)=>(<RegisterCard key={index} {...s}/>))}
          </div>
        </div>
      </div>
    )
  }

  export default DashBoard