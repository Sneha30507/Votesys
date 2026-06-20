import React from "react";
import { Link } from "react-router";

function Party1() {
  return (
    <div className="card1">

      <h2>Political Parties</h2>
      <h1>Select a Political Party to View Complete Details</h1>

      <div className="candidate-box1">

        {/* Card 1 */}
        <div className="candidate2">
          <img
            src="https://randomuser.me/api/portraits/men/10.jpg"
            alt="Rahul Sharma"
          />

          <h3>BJJ Party</h3>

          <div className="party-info">
            <p><strong>Leader:</strong> Rahul Sharma</p>
            <p><strong>Ideology:</strong> Development & Equality</p>
            <p><strong>Established:</strong> 2012</p>
            <p><strong>Symbol:</strong> 🌸 Lotus</p>
          </div>

          <Link to="/party2">
            <button>View Details</button>
          </Link>
        </div>

        {/* Card 2 */}
        <div className="candidate2">
          <img
            src="https://randomuser.me/api/portraits/women/12.jpg"
            alt="Priya Verma"
          />

          <h3>Women Party</h3>

          <div className="party-info">
            <p><strong>Leader:</strong> Priya Verma</p>
            <p><strong>Ideology:</strong> Women Empowerment</p>
            <p><strong>Established:</strong> 2015</p>
            <p><strong>Symbol:</strong> 🌼 Flower</p>
          </div>

          <Link to="/party3">
            <button>View Details</button>
          </Link>
        </div>

        {/* Card 3 */}
        <div className="candidate2">
          <img
            src="https://randomuser.me/api/portraits/men/22.jpg"
            alt="Amit Singh"
          />

          <h3>SST Party</h3>

          <div className="party-info">
            <p><strong>Leader:</strong> Amit Singh</p>
            <p><strong>Ideology:</strong> Social Justice</p>
            <p><strong>Established:</strong> 2010</p>
            <p><strong>Symbol:</strong> ⭐ Star</p>
          </div>

          <Link to="/party4">
            <button>View Details</button>
          </Link>
        </div>

        {/* Card 4 */}
        <div className="candidate2">
          <img
            src="https://i.pinimg.com/originals/5e/ea/64/5eea6425d64e17cbf8ab006cdf9edf0c.jpg"
            alt="Sneha Rao"
          />

          <h3>IT Party</h3>

          <div className="party-info">
            <p><strong>Leader:</strong> Sneha Rao</p>
            <p><strong>Ideology:</strong> Digital Innovation</p>
            <p><strong>Established:</strong> 2018</p>
            <p><strong>Symbol:</strong> 💻 Laptop</p>
          </div>

          <Link to="/party5">
            <button>View Details</button>
          </Link>
        </div>
        <div className="candidate2">
          <img
            src="https://i.pinimg.com/736x/89/f3/32/89f332df4f53ac3c3c129fef2332ffca.jpg"
            alt="Siddharth Tharku"
          />

          <h3>LKB Party</h3>

          <div className="party-info">
            <p><strong>Leader:</strong> Siddharth Thakur</p>
            <p><strong>Ideology:</strong> Rural Development</p>
            <p><strong>Established:</strong> 2011</p>
            <p><strong>Symbol:</strong> 🚜 Tractor</p>
          </div>

          <Link to="/party6">
            <button>View Details</button>
          </Link>
        </div>
        <div className="candidate2">
          <img
            src="https://stylesatlife.com/wp-content/uploads/2017/05/White-collar-formal-shirt.jpg"
            alt="Priyanshu Gupta"
          />

          <h3>APT Party</h3>

          <div className="party-info">
            <p><strong>Leader:</strong> Priyanshu Gupta</p>
            <p><strong>Ideology:</strong> Technology & Innovation</p>
            <p><strong>Established:</strong> 2018</p>
            <p><strong>Symbol:</strong> 💻 Laptop</p>
          </div>

          <Link to="/party7">
            <button>View Details</button>
          </Link>
        </div>
        <div className="candidate2">
          <img
            src="https://5.imimg.com/data5/ECOM/Default/2024/3/404310440/QC/QP/VN/143937491/4364770019-500x500.jpg"
            alt="Pari Chaurasiya"
          />

          <h3>AI Party</h3>

          <div className="party-info">
            <p><strong>Leader:</strong> Pari Chaurasiya</p>
            <p><strong>Ideology:</strong> Artificial Intelligence & Education</p>
            <p><strong>Established:</strong> 2020</p>
            <p><strong>Symbol:</strong> 🤖 Robot</p>
          </div>

          <Link to="/party8">
            <button>View Details</button>
          </Link>
        </div>
        <div className="candidate2">
          <img
            src="https://louisphilippe.abfrl.in/blog/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-11-at-3.32.53-PM.jpeg"
            alt="Golu Raj"
          />

          <h3>BJS Party</h3>

          <div className="party-info">
            <p><strong>Leader:</strong> Golu Raj</p>
            <p><strong>Ideology:</strong> Youth Empowerment</p>
            <p><strong>Established:</strong> 2016</p>
            <p><strong>Symbol:</strong> 🦅 Eagle</p>
          </div>

          <Link to="/party9">
            <button>View Details</button>
          </Link>
        </div>
        

      </div>

    </div>
  );
}

export default Party1;