import React from "react";

function Result() {
  const results = [
    {
      id: 1,
      party: "BJJ Party",
      candidate: "Rahul Sharma",
      studentVotes: 420,
      teacherVotes: 85,
    },
    {
      id: 2,
      party: "Women Party",
      candidate: "Priya Verma",
      studentVotes: 380,
      teacherVotes: 95,
    },
    {
      id: 3,
      party: "SST Party",
      candidate: "Amit Singh",
      studentVotes: 510,
      teacherVotes: 70,
    },
    {
      id: 4,
      party: "IT Party",
      candidate: "Sneha Rao",
      studentVotes: 500,
      teacherVotes: 68,
    },
    {
      id: 5,
      party: "LKB Party",
      candidate: "Siddharth Tharku",
      studentVotes: 490,
      teacherVotes: 65,
    },
    {
      id: 6,
      party: "APT Party",
      candidate: "Priyanshu Gupta",
      studentVotes: 450,
      teacherVotes: 65,
    },
    {
      id: 7,
      party: "AI Party",
      candidate: "Pari Chaurasiya",
      studentVotes: 449,
      teacherVotes: 64,
    },
    {
      id: 8,
      party: "BJS Party",
      candidate: "Golu Raj",
      studentVotes: 300,
      teacherVotes: 60,
    },
  ];

  return (
    <div className="result-container">
      <h1>Election Result 2026</h1>

      <table className="result-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Party Name</th>
            <th>Candidate</th>
            <th>Student Votes</th>
            <th>Teacher Votes</th>
            <th>Total Votes</th>
          </tr>
        </thead>

        <tbody>
          {results.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.party}</td>
              <td>{item.candidate}</td>
              <td>{item.studentVotes}</td>
              <td>{item.teacherVotes}</td>
              <td>{item.studentVotes + item.teacherVotes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Result;