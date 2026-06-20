import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";

function Second() {
  const navigate = useNavigate();

  useEffect(() => {
    if (window.performance.navigation.type === 1) {
      navigate("/github");
    }
  }, [navigate]);

  const [college, setCollege] = useState("");
  const [letterId, setLetterId] = useState("");
  const [year, setYear] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!college || !letterId || !year || !password) {
      alert("Please fill all fields.");
      return;
    }

    if (Number(year) < 2) {
      alert("You are not eligible. Only 2nd year or above students can register.");
      return;
    }

    navigate("/Thanks");
  };

  const resetHandler = () => {
    setCollege("");
    setLetterId("");
    setYear("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="container1">
      <form onSubmit={submitHandler} className="login-form1">
        <h2>Registration</h2>

        College Name :
        <input
          type="text"
          placeholder="Enter College Name"
          value={college}
          onChange={(e) => setCollege(e.target.value)}
        />

        Letter ID :
        <input
          type="number"
          placeholder="Enter Letter ID"
          value={letterId}
          onChange={(e) => setLetterId(e.target.value)}
        />

        Year :
        <input
          type="number"
          placeholder="Enter Current Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        Password :
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Submit</button>
        <button type="button" onClick={resetHandler}>
          Reset
        </button>
      </form>
    </div>
  );
}

export default Second;