import React from "react";

function Party5() {
  return (
    <div className="profile-page">

      <h1 className="profile-title">Sneha Rao</h1>

      <div className="profile-content">

        {/* Left Side */}
        <div className="left-content">

          <p>
            <b>Sneha Rao</b> is an Indian technology entrepreneur and politician
            representing the <b>IT Party</b>. She has worked for more than
            12 years in the fields of digital transformation, education, and
            women empowerment through technology.
          </p>

          <h2>Political Career</h2>

          <p>
            Sneha Rao entered politics with the vision of building a
            technology-driven India. She focuses on digital education,
            transparent governance, startup growth, cyber security, and
            creating employment opportunities for young professionals.
          </p>

          <h2>Achievements</h2>

          <ul>
            <li>Launched 100+ Digital Learning Centers</li>
            <li>Supported 500+ Technology Startups</li>
            <li>Created Employment Programs for Youth</li>
            <li>Promoted Women in Technology Initiatives</li>
            <li>Introduced Smart City Digital Services</li>
          </ul>

          <h2>Election Manifesto</h2>

          <ul>
            <li>Free Digital Education for Students</li>
            <li>High-Speed Internet in Rural Areas</li>
            <li>AI & Startup Development Programs</li>
            <li>Employment Opportunities for Youth</li>
            <li>Women Safety through Smart Technology</li>
            <li>Transparent Digital Governance</li>
          </ul>

        </div>

        {/* Right Side */}
        <div className="right-content">

          <h3>Sneha Rao</h3>

          <img
            src="https://i.pinimg.com/originals/5e/ea/64/5eea6425d64e17cbf8ab006cdf9edf0c.jpg"
            alt="Sneha Rao"
          />

          <table>
            <tbody>

              <tr>
                <th>Born</th>
                <td>18 September 1990</td>
              </tr>

              <tr>
                <th>Age</th>
                <td>35 Years</td>
              </tr>

              <tr>
                <th>Party</th>
                <td>IT Party</td>
              </tr>

              <tr>
                <th>Education</th>
                <td>M.Tech (Computer Science)</td>
              </tr>

              <tr>
                <th>Profession</th>
                <td>Software Engineer & Politician</td>
              </tr>

              <tr>
                <th>Experience</th>
                <td>12 Years</td>
              </tr>

              <tr>
                <th>State</th>
                <td>Karnataka</td>
              </tr>

              <tr>
                <th>Constituency</th>
                <td>Bengaluru South</td>
              </tr>

            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
}

export default Party5;