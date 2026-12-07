import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerStudent } from "../services/StudentApi";
import { Button } from "../components/ui/button";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    age: "",
    password: "",
  });
  // update form values
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  //Register Student
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await registerStudent(form);
      alert(response.message);
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || error.message || "Registration failed");
    }
  };
  return (
    <div>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />
        <input
          name="age"
          type="number"
          placeholder="Age"
          min="18"
          max="50"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password (at least 8 characters)"
          minLength={8}
          value={form.password}
          onChange={handleChange}
          required
        />
        <Button type="submit">Register</Button>
      </form>
    </div>
  );
}
export default Register;