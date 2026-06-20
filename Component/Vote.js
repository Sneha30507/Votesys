import React, { useState } from "react";

function Vote() {
  const [hasVoted, setHasVoted] = useState(false);

const handleVote = () => {
  if (hasVoted) {
    alert("⚠️ You have already voted!");
    return;
  }

  alert("✅ Your vote has been submitted successfully!");
  setHasVoted(true);
};

  const candidates = [
    {
      id: 1,
      name: "Rahul Sharma",
      party: "BJJ Party",
      image: "https://randomuser.me/api/portraits/men/10.jpg",
    },
    {
      id: 2,
      name: "Priya Singh",
      party: "Women Party",
      image: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      id: 3,
      name: "Amit Kumar",
      party: "SST Party",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
    },
    {
      id: 4,
      name: "Sneha Roy",
      party: "IT Party",
      image: "https://i.pinimg.com/originals/5e/ea/64/5eea6425d64e17cbf8ab006cdf9edf0c.jpg",
    },
    {
      id: 5,
      name: "Siddharth Thakur",
      party: "LKB Party",
      image: "https://i.pinimg.com/736x/89/f3/32/89f332df4f53ac3c3c129fef2332ffca.jpg",
    },
    {
      id: 6,
      name: "Priyanshu Gupta",
      party: "APT Party",
      image: "https://stylesatlife.com/wp-content/uploads/2017/05/White-collar-formal-shirt.jpg",
    },
    {
      id: 7,
      name: "Pari Chaurasiya",
      party: "AI Party",
      image: "https://5.imimg.com/data5/ECOM/Default/2024/3/404310440/QC/QP/VN/143937491/4364770019-500x500.jpg",
    },
    {
      id: 8,
      name: "Golu Raj",
      party: "BJS Party",
      image: "https://louisphilippe.abfrl.in/blog/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-11-at-3.32.53-PM.jpeg",
    },



  ];


  return (
    <div className="vote-page">
      <h1 className="title">🗳️ Voting </h1>

      <p className="subtitle">
        Select your preferred candidate and cast your vote securely.
      </p>

      <div className="candidate-container1">
        {candidates.map((candidate) => (
          <div className="candidate-card" key={candidate.id}>
            <img src={candidate.image} alt={candidate.name} />

            <h2>{candidate.name}</h2>

            <p>{candidate.party}</p>

            <button
  className={`vote-btn3 ${hasVoted ? "voted" : ""}`}
  onClick={handleVote}
>
  {hasVoted ? "Voted" : "Vote"}
</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Vote;