import { useState } from "react"; 
import { useNavigate } from "react-router-dom"; 
import axios from "axios"; 
import "./Register.css"; // Regular direct import

function Register() { 
  const navigate = useNavigate(); 
  const [name, setName] = useState(""); 
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState(""); 

  const registerUser = async () => { 
    try { 
      await axios.post("https://notes-manager-xuo6.onrender.com/api/users/register", { name, email, password }); 
      alert("Registration Successful"); 
      navigate("/"); 
    } catch (error) { 
      alert("Registration Failed"); 
    } 
  }; 

  return ( 
    <div className="registerPageWrapper"> 
      <div className="registerCard3d"> 
        <h2>REGISTER</h2> 
        
        <div className="inputGroup">
          <label>Name</label>
          <input 
            type="text" 
            placeholder="Enter your name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          /> 
        </div>

        <div className="inputGroup">
          <label>Email</label>
          <input 
            type="email" 
            placeholder="Enter your email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          /> 
        </div>

        <div className="inputGroup">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="Enter your password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          /> 
        </div>

        <button className="btnRegister3d" onClick={registerUser}> 
          Register 
        </button> 
        
        <div className="registerFooter"> 
          Already have an account?{" "} 
          <button onClick={() => navigate("/")}> 
            Login 
          </button> 
        </div> 
      </div> 
    </div> 
  ); 
} 

export default Register;
