import React, { useState } from 'react';
import "../App.css"
import { useNavigate } from 'react-router-dom';
 function Register(props) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(true);
  const navigate = useNavigate();
  function handleRegister() {
      const response  = fetch('http://localhost:5000/api/auth/register' , {
        method: "POST",
        headers:{
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ 
          username: username,
          email:email,
          password:password
        })
      });
      let result = response.then((data)=> data.json())
      result.then((data)=>{
        console.log(data , "data");
        alert("Registered successfully")
        setUsername("")
        setEmail("")
        setPassword("")
      })
  }
// <img src={video.thumbnailUrl} width="200px" height="200px"/>
  function handleLogin() {
    const response  = fetch('http://localhost:5000/api/auth/login' , {
        method: "POST",
        headers:{
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ 
          email:email,
          password:password
        })
      });
      let result = response.then((data)=> data.json())
      result.then((datas)=>{
        console.log("data" , datas);
        alert("Loggedin successfully");
        localStorage.setItem("token" , datas.token);
        navigate('/channels');
        setEmail("");
        setPassword("");
      })
  }

  return (
    <div style={{visibility:`${props.isVisible?"visible":"hidden"}`,position:"relative", width:"400px", marginLeft:"700px"}}
    >
      <div style={{position:"relative",width:"100%",alignItems:"center",justifyContent:"center", margin:"auto",backgroundColor:"lightskyblue",borderRadius:"10px"}}>
        <div>
          <button
            type="button" style={{borderRadius:"10px",  margin:"10px", padding:"5px"}}          
            onClick={props.onClose}
          >
            <span >Close modal</span>
          </button>
          <div >
            <h3 >
              Sign in to our platform
            </h3>
            <form >
              {!isSignUp && (
                <div className='inp3'>
                  <label
                    htmlFor="Username"
                  >
                    Your FullName
                  </label>
                  <input
                    type="text"
                    name="Username"
                    id="Username"
                    value={username}
                    placeholder="Enter your name"
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              )}

              <div className='inp3'>
                <label
                  htmlFor="email"
                >
                  Your email
                </label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  id="email"
                  placeholder="name@company.com"
                  required
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className='inp3'>
                <label
                  htmlFor="password"
                >
                  Your password
                </label>
                <input
                  type="password"
                  name="password"
                  value={password}
                  id="password"
                  placeholder="••••••••"
                  required
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div >
                <div className='inp3' >
                  <div >
                    <input
                      id="remember"
                      type="checkbox"
                      value=""
                      required
                    />
                  </div>
                  <label
                    htmlFor="remember"
                  >
                    Remember me
                  </label>
                </div>
                <a
                  href="#"
                >
                  Lost Password?
                </a>
              </div>
              <button
                type="submit"
                onClick={
                  !isSignUp ? (e) => handleRegister(e) : (e) => handleLogin(e)
                } style={{margin:"10px",borderRadius:"5px"}}
              >
                {!isSignUp ? "Register" : "Login to your account"}
              </button>
              <div>
                Not registered?{" "}
                <a
                  href="#"
                  onClick={() => setIsSignUp(false)}
                >
                  Create account
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;