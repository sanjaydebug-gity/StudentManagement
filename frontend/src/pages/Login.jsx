import {useState} from "react";
import {loginStudent} from "../services/StudentApi"
import {Button} from "@/components/ui/button"

function Login(){
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const handleLogin = async (e)=>{
        e.preventDefault()
        try{
            const response = await loginStudent({email:email,password:password})
            console.log("Login successful",response)
        }catch(error){
            console.error("Error in login",error)}}
    
  return(
        <div className="flex flex-col items-center">
            <h2 className="hover:text-xl text-lg"> Student Login </h2>
            <form onSubmit={handleLogin} className="flex flex-col gap-2">
                <input name="email" type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required className="border p-4 m-2"/>
                <input name="password" type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required className="border p-4 m-2"/>
                <Button variant="primary" type="submit" className="border border-gray-600">Login</Button>
            </form>
        </div>
    ) 
}
export default Login