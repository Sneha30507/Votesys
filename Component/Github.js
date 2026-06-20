import React, { useState } from "react";
import { useNavigate } from "react-router";

function Github() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [collage,setCollage]=useState("");

const submitHandler = (e) => {
  e.preventDefault();

  if (!name || !email || !password || !collage) {
    alert("Invalid! Please fill all fields.");
    return;
  }

  navigate("/Second");
};
const resetHandler = () => {
  setName("");
  setEmail("");
  setPassword("");
  setCollage("");
};

  return (
    <div className="container1">
      <form onSubmit={submitHandler} className="login-form1">
        <h2>Registration</h2>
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

export default Github;