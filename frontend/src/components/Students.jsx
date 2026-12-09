import { useState,useEffect } from 'react'
import { Button } from '../components/ui/button'
import {getStudents,addStudent,updateStudent,deleteStudent} from '../services/StudentApi'

// const allowedDomain="https://jsonplaceholder.typicode.com";

function Students() {
    const [students,setStudents]=useState([])
    const [formData,setFormData]=useState({name:"",email:"",department:"",age:""})
    const [editId,setEditId]=useState(null)

    const fetchStudents=async()=>{
    try{
        const data=await getStudents()
        setStudents(data)
    }catch(error){
        console.error("Error fetching students:",error)}}
    
    useEffect(()=>{
    fetchStudents();},[])    

    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }

    const handleSubmit=async(e)=>{
        e.preventDefault()
        try{
            const studentData={...formData, age:Number(formData.age)}
            if(editId){
                await updateStudent(editId,studentData)
                console.log("Student updated successfully")}
            else{
                await addStudent(studentData)
                console.log("Student created successfully")}
            setFormData({name:"",email:"",department:"",age:""})
            setEditId(null)
            fetchStudents()}
        catch(error){
            console.error("Error submitting form:",error)}}

    const handleCancel=()=>{
        setFormData({name:"",email:"",department:"",age:""})
        setEditId(null)}        

    const handleEdit=(s)=>{
        setFormData({name:s.name,email:s.email,department:s.department,age:s.age})
        setEditId(s._id)}
    
    const handleDelete = async(id)=>{
        try{
            await deleteStudent(id)
            console.log("Deleted Successfully")
            fetchStudents()}
        catch(error){
            console.error("Error in deleting")}
    }

    return(
        <div className='container p-5'>
            <h1> Enter Student Values </h1>
            <h2>{editId? "Update Student":"Add Student"}</h2>
            <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder='Name' value={formData.name} onChange={handleChange} required/>
            <br/>
            <input type="email" name="email" placeholder='Email' value={formData.email} onChange={handleChange} required/>
            <br/>
            <input type="text" name="department" placeholder='Department' value={formData.department} onChange={handleChange} required/>
            <br/>
            <input type="number" name="age" placeholder='Age' value={formData.age} onChange={handleChange} min="18" max="50" required/>
            <br/>
            <Button variant="primary" type="submit">{editId? "Update Student":"Add Student"}</Button>
            {editId && (<Button variant="secondary" onClick={handleCancel}>Cancel</Button>)}
            </form>
            <hr/>
            <h2>Students List</h2>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>   
                        <th>Email</th>
                        <th>Department</th>
                        <th>Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((s)=>(
                        <tr key={s._id}>
                            <td>{s.name}</td>
                            <td>{s.email}</td>
                            <td>{s.department}</td>
                            <td>{s.age}</td>
                            <td> <Button variant="primary" onClick={() => handleEdit(s)}>Edit</Button> </td>
                            <td> <Button variant="danger" onClick={() => handleDelete(s._id)}>Delete</Button></td>
                         </tr>))}       
                </tbody>
            </table>
        </div>)
    }
export default Students