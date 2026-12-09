import { useState } from "react";
import {Button} from "@/components/ui/button"


function Profile() {
  const [student, setStudent] = useState("");

  async function fetchProfile() {
    try {
      const response = await fetch("http://localhost:5000/api/students/profile",{ credentials: "include" });
      const data = await response.json();
      setStudent(data.student);
    } catch (error) {
      console.error(error);}
  }

  return (
    <div className="m-2 p-4">
      <h1 className="text-lg text-semibold">Profile</h1>
      <Button variant="contained" onClick={fetchProfile} className="border border-gray-600">Fetch Profile</Button>
      <br/>
      {student && (
        <div className="flex flex-col gap-2 ">
          <p>Name: {student.name}</p>
          <p>Email: {student.email}</p>
          <p>Department: {student.department}</p>
          <p>Age: {student.age}</p>
        </div>
      )}
    </div>
  );
}

export default Profile;