import React from "react";
import { Link } from "react-router";


function Home() {
  return (
    <div className="home">


      {/* Hero Section */}

      <section className="hero">

        <div className="hero-left">
          <img
            src="https://i.pinimg.com/736x/57/09/b5/5709b57e92cf909d4c500e83bb5396bb.jpg"
            alt="Vote"
          />
        </div>

        <div className="hero-center">
          <h1>Welcome to Online Voting System</h1>

          <p>Your Vote, Your Voice.</p>

          <p>Vote for a Better Tomorrow.</p>

          <Link to="/vote">
            <button className="vote-btn">Vote Now</button>
          </Link>
        </div>

        <div className="hero-right">
          <img
            src="https://img.magnific.com/premium-photo/professional-business-woman-with-arms-folded_961875-355191.jpg"
            alt="People"
          />
        </div>

      </section>

      {/* Main Section */}

      <section className="main-container">

        {/* Election Info */}

        <div className="card">

          <h2>Election Information</h2>

          <p><strong>Status:</strong> Active</p>

          <p><strong>Start:</strong> 20 December 2026</p>

          <p><strong>End:</strong> 31 December 2026</p>

          <p><strong>Election:</strong> College Election</p>

        </div>

        {/* Candidates */}

        <div className="card">

          <h2>Top Candidates</h2>

          <div className="candidate-box">

            <div className="candidate">
              <img
                src="https://randomuser.me/api/portraits/men/10.jpg"
                alt=""
              />
              <h3>Rahul Sharma</h3>
              <p>BJJ Party</p>

              <Link to="/party2">
                <button>View</button>
              </Link>
            </div>

            <div className="candidate">
              <img
                src="https://randomuser.me/api/portraits/women/12.jpg"
                alt=""
              />
              <h3>Priya Verma</h3>
              <p>Women party</p>

              <Link to="/party3">
                <button>View</button>
              </Link>
            </div>

            <div className="candidate">
              <img
                src="https://randomuser.me/api/portraits/men/22.jpg"
                alt=""
              />
              <h3>Amit Singh</h3>
              <p>SST Party</p>

              <Link to="/party4">
                <button>View</button>
              </Link>
            </div>

          </div>

        </div>

        {/* How It Works */}

        <div className="card">

          <h2>How It Works</h2>

          <p>① Register Yourself</p>

          <p>② Login</p>

          <p>③ Vote Securely</p>

          <p>④ Check Result</p>

        </div>

      </section>

      {/* Statistics */}

      <section className="stats">

        <div className="stat-card">
          <h2>1250</h2>
          <p>Total Voters</p>
        </div>

        <div className="stat-card">
          <h2>3</h2>
          <p>Candidates</p>
        </div>

        <div className="stat-card">
          <h2>980</h2>
          <p>Votes Cast</p>
        </div>

        <div className="stat-card">
          <h2>270</h2>
          <p>Pending Votes</p>
        </div>

      </section>

      {/* Footer */}

      <footer>
        <p>© 2026 Online Voting System | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default Home;