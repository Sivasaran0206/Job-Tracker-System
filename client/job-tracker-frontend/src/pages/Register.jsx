import { useState } from "react";
import API from "../services/api";
import "../styles/auth.css";

function Register(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = async(e)=>{

    e.preventDefault();

    await API.post("/auth/register",{
      name,
      email,
      password
    });

    alert("Registered successfully");
  }

  return(

    <div className="auth-container">

      <form className="auth-form" onSubmit={handleSubmit}>

        <h2>Register</h2>

        <input
          placeholder="Name"
          onChange={(e)=>setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>

      </form>

    </div>
  )
}

export default Register;