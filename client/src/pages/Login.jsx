import { useState } from "react"; 
import axios from "axios"; 
import { useNavigate } from "react-router-dom"; 
import  "./Login.css"; // Imported safely as local modules

function Login() { 
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState(""); 
  const [rememberMe, setRememberMe] = useState(false); 
  const navigate = useNavigate(); 

  const loginUser = async () => { 
    try { 
      const res = await axios.post("https://notes-manager-xuo6.onrender.com/api/users/login", { 
        email, 
        password, 
      }); 
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.user.name);
      alert("Login successful"); 
      navigate("/notes"); 
      console.log("Login response:", res.data); 
    } catch (error) { 
      alert("Login failed"); 
      console.error("Login error:", error); 
    } 
  }; 

  return ( 
    /* THIS WRAPPER IS WHAT CENTERS EVERYTHING ONLINE LOCALLY */ 
    <div className="loginPageWrapper"> 
      <div className="loginCard3d"> 
        <h2>LOGIN</h2> 
        
        <div className="inputGroup"> 
          <label>Email</label> 
          <input 
            type="email" 
            placeholder="enter your email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          /> 
        </div> 
        
        <div className="inputGroup"> 
          <label>Password</label> 
          <input 
            type="password" 
            placeholder="enter your password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          /> 
        </div> 
        
        <div className="loginMeta"> 
          <label> 
            <input 
              type="checkbox" 
              checked={rememberMe} 
              onChange={(e) => setRememberMe(e.target.checked)} 
              style={{ width: "auto", margin: 0 }} 
            /> 
            Remember me 
          </label> 
          <a href="#forgot">Forgot Password?</a> 
        </div> 
        
        <button className="btnLogin3d" onClick={loginUser}> 
          Login 
        </button> 
        
        <div className="loginFooter"> 
          Don't have an account?{" "} 
          <button onClick={() => navigate("/register")}> 
            Sign Up 
          </button> 
        </div> 
      </div> 
    </div> 
  ); 
} 

export default Login;
