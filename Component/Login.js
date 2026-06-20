import React, { useState } from "react";
import { useNavigate } from "react-router";

function Login() {
  const navigate=useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [collage,setCollage]=useState("");

const submitHandler = (e) => {
  e.preventDefault();

  if (!name || !email || !password) {
    alert("Invalid! Please fill all fields.");
    return;
  }

  // alert("Form Submitted Successfully!");

  // setName("");
  // setEmail("");
  // setPassword("");
  // setCollage("");
  navigate("/Election");

};
const resetHandler = () => {
  setName("");
  setEmail("");
  setPassword("");
  setCollage("");
};

  return (
    <div className="container">
      <form onSubmit={submitHandler} className="login-form">
        <h2>Login</h2>
        Name : <input type="name"placeholder="Enter Name"value={name}onChange={(e) => setName(e.target.value)}/>
        <br>
        </br>
        Collage Name : <input type="name"placeholder="Enter Collage Name "value={collage}onChange={(e) => setCollage(e.target.value)}/>
        <br>
        </br>

        Email : <input type="email"placeholder="Enter Email"value={email}onChange={(e) => setEmail(e.target.value)}/>
        <br>
        </br>
        Password : <input type="password" placeholder="Enter Password" value={password}onChange={(e) => setPassword(e.target.value)}/>
        <br>
        </br>
        <br>
        </br>

        <button type="submit">Submit</button>
        <button type="button" onClick={resetHandler}>Reset</button>
      </form>
    </div>
  );
}

export default Login;