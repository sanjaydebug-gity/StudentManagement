import React from 'react'

const App = () => {
  const handleClick = () => {
    let name = document.getElementById("Name").value
    let age = document.getElementById("Age").value
    let email = document.getElementById("Email").value
    let password = document.getElementById("Password").value
    let confirmPassword = document.getElementById("ConfirmPassword").value
    if (name === "" || age === "" || email === "" || password === "" || confirmPassword === "") {
      document.getElementById("h3").innerHTML = "Please fill all the fields"
    } else if (password !== confirmPassword) {
      document.getElementById("h3").innerHTML = "Passwords do not match"
    } else {
      document.getElementById("h3").innerHTML = "Registration Successful"
    }
  }
  return (
    <div>
      <div className="grid grid-cols-1 gap-2 p-4 m-4">
        <h1 className="Title"style={{color:"crimson"}}fontSize="2xl">Registration Form</h1>
        <h3>Enter Your Details Below</h3>
        <div className="flex flex-row-1 gap-2">
          <label>Name</label>
          <input type="text" id="Name" placeholder="Enter your name"/>
        </div>
        <div className="flex flex-row-1 gap-2">
          <label>Age</label>
          <input type="number" id="Age" placeholder="Enter your age"/>
        </div>
        <div className="flex flex-row-1 gap-2">
          <label>Email</label>
          <input type="email" id="Email" placeholder="Enter your email"/>
        </div>
        <div className="flex flex-row-1 gap-2">
          <label>Password</label>
          <input type="password" id="Password" placeholder="Enter your password"/>
        </div>
        <div className="flex flex-row-1 gap-2">
          <label>Confirm Password</label>
          <input type="password" id="ConfirmPassword" placeholder="Confirm your password"/>
        </div>
        <br/><br/>
        <button id="btn" onClick={handleClick}>Submit</button>
      </div>
      <h3 id="h3"style={{color:"crimson"}}></h3>
      <div className="text-blue-500 grid grid-cols-1 gap-2">
        <h3>No - 1</h3>
        <h3>No - 2</h3>
        <h3>No - 3</h3>
        <h3>No - 4</h3>
      </div>
    </div>
  )
}

export default App