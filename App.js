import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter,Routes,Route,Link } from "react-router";
import Election from "./Component/Election";
import Home from "./Component/Home"
import Login from "./Component/Login";
import Github from "./Component/Github";
import Second from "./Component/Second";
import Thanks from "./Component/Thanks";
import Vote from "./Component/Vote";
import Result from "./Component/Result";
import Party1 from "./Component/party1";
import Party2 from "./Component/party2";
import Party3 from "./Component/party3";
import Party4 from "./Component/party4";
import Party5 from "./Component/party5";
import Party6 from "./Component/party6";
import Party7 from "./Component/party7";
import Party8 from "./Component/party8";
import Party9 from "./Component/party9";
function App(){
    return(
        <>
            <BrowserRouter>
             <nav className="navbar">
                    <div className="logo">🗳 VoteSys</div>
            
                    <h2 className="title">Online Voting System</h2>
            
                    <ul className="menu">
                      <li>
                        <Link to="/">Home</Link>
                      </li>
            
                      
                       <li>
                        <Link to="/election">Election</Link>
                      </li>

            
                      <li>
                        <Link to="/result">Result</Link>
                      </li>
            
                      <li>
                        <Link to="/login">
                          <button className="login-btn">Login</button>
                        </Link>
                      </li>
            
                      <li>
                        <Link to="/github">
                          <button className="register-btn">Register</button>
                        </Link>
                      </li>
                    </ul>
                  </nav>
            <Routes>
                <Route path="/" element={<Home/>}></Route>
                <Route path="/github" element={<Github/>}></Route>
                <Route path="/second" element={<Second/>}></Route>
                <Route path="/Thanks" element={<Thanks/>}></Route>
                <Route path="/login" element={<Login/>}></Route>
                <Route path="/Election" element={<Election/>}></Route>
                <Route path="/Vote" element={<Vote/>}></Route>
                <Route path="/Result" element={<Result/>}></Route>
                <Route path="/Party1" element={<Party1 />} />
                <Route path="/party2" element={<Party2 />} />
                <Route path="/Party3" element={<Party3 />} />
                <Route path="/Party4" element={<Party4 />} />
                <Route path="/Party5" element={<Party5 />} />
                <Route path="/Party6" element={<Party6 />} />
                <Route path="/Party7" element={<Party7 />} />
                <Route path="/Party8" element={<Party8 />} />
                <Route path="/Party9" element={<Party9 />} />
                
                
                
            </Routes>
            </BrowserRouter>
        </>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
