import React from "react";

function Party6() {
  return (
    <div className="profile-page">

      <h1 className="profile-title">Siddharth Thakur</h1>

      <div className="profile-content">

        {/* Left Side */}
        <div className="left-content">

          <p>
            <b>Siddharth Thakur</b> is an Indian politician and social worker
            representing the <b>LKB Party</b>. He has worked for more than
            15 years in the fields of rural development, agriculture, education,
            and public welfare.
          </p>

          <h2>Political Career</h2>

          <p>
            Siddharth Thakur entered politics with the vision of improving
            village infrastructure and creating employment opportunities for
            rural youth. He focuses on farmers' welfare, better healthcare,
            quality education, and transparent governance.
          </p>

          <h2>Achievements</h2>

          <ul>
            <li>Developed Rural Road Infrastructure</li>
            <li>Started Free Healthcare Camps in Villages</li>
            <li>Launched Skill Development Programs for Youth</li>
            <li>Promoted Modern Farming Techniques</li>
            <li>Improved Drinking Water Facilities</li>
          </ul>

          <h2>Election Manifesto</h2>

          <ul>
            <li>Modern Agriculture Support</li>
            <li>Employment Opportunities for Rural Youth</li>
            <li>Free Healthcare Facilities</li>
            <li>Better Government Schools</li>
            <li>Road and Infrastructure Development</li>
            <li>Transparent & Corruption-Free Governance</li>
          </ul>

        </div>

        {/* Right Side */}
        <div className="right-content">

          <h3>Siddharth Thakur</h3>

          <img
            src="https://i.pinimg.com/736x/89/f3/32/89f332df4f53ac3c3c129fef2332ffca.jpg"
            alt="Siddharth Thakur"
          />

          <table>
            <tbody>

              <tr>
                <th>Born</th>
                <td>12 March 1986</td>
              </tr>

              <tr>
                <th>Age</th>
                <td>40 Years</td>
              </tr>

              <tr>
                <th>Party</th>
                <td>LKB Party</td>
              </tr>

              <tr>
                <th>Education</th>
                <td>M.A. (Political Science)</td>
              </tr>

              <tr>
                <th>Profession</th>
                <td>Politician & Social Worker</td>
              </tr>

              <tr>
                <th>Experience</th>
                <td>15 Years</td>
              </tr>

              <tr>
                <th>State</th>
                <td>Madhya Pradesh</td>
              </tr>

              <tr>
                <th>Constituency</th>
                <td>Bhopal</td>
              </tr>

            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
}

export default Party6;