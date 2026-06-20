import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  FaUsers,
  FaVoteYea,
  FaUserTie,
  FaCalendarAlt,
  FaSearch,
  FaCheckCircle,
} from "react-icons/fa";


function Election() {
  const navigate = useNavigate();

const handleVoteNow = () => {
  navigate("/vote");
};
  const [search, setSearch] = useState("");
  const electionDate = new Date("December 31, 2026 09:00:00").getTime();

  const calculateTime = () => {
    const now = new Date().getTime();
    const distance = electionDate - now;

    return {
      days: Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24))),
      hours: Math.max(
        0,
        Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      ),
      minutes: Math.max(
        0,
        Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      ),
      seconds: Math.max(
        0,
        Math.floor((distance % (1000 * 60)) / 1000)
      ),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const candidates = [
    {
      id: 1,
      name: "Rahul Sharma",
      party: "BJJ Party",
      age: 42,
      experience: "15 Years",
      image:
        "https://randomuser.me/api/portraits/men/10.jpg",
      description:
        "Focused on education, employment and Digital India initiatives.",
    },
    {
      id: 2,
      name: "Priya Verma",
      party: "Women Party",
      age: 38,
      experience: "12 Years",
      image:
        "https://randomuser.me/api/portraits/women/12.jpg",
      description:
        "Dedicated to women empowerment, healthcare and social welfare.",
    },
    {
      id: 3,
      name: "Amit Singh",
      party: "SST Party",
      age: 45,
      experience: "18 Years",
      image:
        "https://randomuser.me/api/portraits/men/22.jpg",
      description:
        "Working towards infrastructure, technology and youth development.",
    },
  ];

  const filteredCandidates = candidates.filter((candidate) =>
    candidate.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="voting-container">
      {/* Hero Section */}
      <div className="hero1">
        <img
          className="banner"
          src="https://media.istockphoto.com/id/1284142577/vector/online-voting-word-concepts-banner.jpg?s=612x612&w=0&k=20&c=bYsUmZTOaf0qoYkMSi-D8CBYTFbSf7IgHYya2ipe20k="
          alt="Banner"
        />

        <div className="overlay">
          <h1>ELECTION 2026</h1>
          <p>Your Vote • Your Voice • Your Future</p>

          <button className="vote-btn"  onClick={handleVoteNow}>
            Vote Now
          </button>
        </div>
      </div>

      {/* Countdown */}
      <section className="countdown">
        <h2>Election Countdown</h2>

        <div className="timer">
          <div>
            <h1>{timeLeft.days}</h1>
            <p>Days</p>
          </div>

          <div>
            <h1>{timeLeft.hours}</h1>
            <p>Hours</p>
          </div>

          <div>
            <h1>{timeLeft.minutes}</h1>
            <p>Minutes</p>
          </div>

          <div>
            <h1>{timeLeft.seconds}</h1>
            <p>Seconds</p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats">

        <div className="stat-card">
          <FaUsers className="icon" />
          <h2>15,245</h2>
          <p>Registered Voters</p>
        </div>

        <div className="stat-card">
          <FaVoteYea className="icon" />
          <h2>8,924</h2>
          <p>Votes Cast</p>
        </div>

        <div className="stat-card">
          <FaUserTie className="icon" />
          <h2>3</h2>
          <p>Candidates</p>
        </div>

        <div className="stat-card">
          <FaCalendarAlt className="icon" />
          <h2>31 Dec</h2>
          <p>Election Date</p>
        </div>

      </section>

      {/* About */}
      <section className="about">
        <h2>About Election</h2>

        <p>
          Welcome to the Online Voting System. This platform provides a secure,
          transparent and efficient way to conduct elections online. Voters can
          register, log in, view candidates and cast their vote from anywhere.
          Every voter can vote only once, ensuring fairness and accuracy. The
          system improves transparency while reducing paperwork and manual
          effort.
        </p>
      </section>


      {/* Candidates */}

      <section className="candidate-section">

        <h2>Election Candidates</h2>

        <div className="candidate-container">

          {filteredCandidates.map((candidate) => (
            <div className="card" key={candidate.id}>

              <img
                src={candidate.image}
                alt={candidate.name}
                className="candidate-img"
              />

              <h3>{candidate.name}</h3>

              <h4>{candidate.party}</h4>

              <p><strong>Age:</strong> {candidate.age}</p>

              <p><strong>Experience:</strong> {candidate.experience}</p>

              <p>{candidate.description}</p>

              {/* <button
                  className="profile-btn"
                  onClick={() => navigate("/party2")}
              >
                   View Profile
              </button> */}

              <button className="vote-btn2">
                Vote
              </button>
              

            </div>
          ))}
          

        </div>
      <button
  className="vote1"
  onClick={() => navigate("/Party1")}
>
  Party List
</button>

      </section>


      {/* Timeline */}

      <section className="timeline">

        <h2>Election Timeline</h2>

        <div className="timeline-box">

          <div>
            <FaCheckCircle />
            <p>Registration</p>
          </div>

          <div>
            <FaCheckCircle />
            <p>Nomination</p>
          </div>

          <div>
            <FaCheckCircle />
            <p>Campaign</p>
          </div>

          <div>
            <FaCheckCircle />
            <p>Voting Day</p>
          </div>

          <div>
            <FaCheckCircle />
            <p>Result</p>
          </div>

        </div>

      </section>

      {/* Notice */}

      <section className="notice">

        <h2>Latest Updates</h2>

        <ul>
          <li>Voting Starts : 31 December 2026</li>
          <li>Last Registration : 20 December 2026</li>
          <li>Result Declaration : 01 January 2027</li>
        </ul>

      </section>
      

      {/* Schedule */}

      <section className="schedule">

        <h2>Election Schedule</h2>

        <table>

          <thead>

            <tr>
              <th>Date</th>
              <th>Event</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>20 Dec</td>
              <td>Registration Ends</td>
            </tr>

            <tr>
              <td>25 Dec</td>
              <td>Candidate List</td>
            </tr>

            <tr>
              <td>31 Dec</td>
              <td>Voting Day</td>
            </tr>

            <tr>
              <td>01 Jan</td>
              <td>Election Result</td>
            </tr>

          </tbody>

        </table>

      </section>
      

      {/* Footer */}

      <footer className="footer">

        <h2>Online Voting System</h2>

        <p>Secure • Transparent • Digital Democracy</p>

        <p>© 2026 Election Commission. All Rights Reserved.</p>

      </footer>

    </div>
  );
}

export default Election;