import {registerStudent} from "../services/StudentApi"
import {Button} from "@/components/ui/button"

function Register(){

    const handleSubmit = async (e)=>{
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const studentData = Object.fromEntries(formData.entries())
        try{
            await registerStudent(studentData)
            console.log("Student registeration successfully")}
        catch(error){console.error("Error in registeration",error)}}
    return(
        <div>
            <h2> Student Registration </h2>
            <form onSubmit={handleSubmit}>
                <input name="name" type="text" placeholder="Name" required />
                <input name="email" type="email" placeholder="Email" required />
                <input name="department" type="text" placeholder="Department" required />
                <input name="age" type="number" placeholder="Age" required />
                <input name="password" type="password" placeholder="Password" required />
                <Button variant="primary" type="submit" className="border">Register</Button>
            </form>
        </div>
    )
}
export default Register       