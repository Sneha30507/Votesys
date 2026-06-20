import React from "react";


function Party2() {
  return (
    <div className="profile-page">

      <h1 className="profile-title">Rahul Sharma</h1>

      <div className="profile-content">

        {/* Left Side */}
        <div className="left-content">

          <p>
            <b>Rahul Sharma</b> is an Indian politician and social worker
            representing the <b>BJJ Party</b>. He is known for his work in
            education, healthcare, and rural development. Over the past 15
            years, he has actively contributed to public welfare projects and
            infrastructure development.
          </p>

          <h2>Political Career</h2>

          <p>
            Rahul Sharma started his political journey in 2010. Since then,
            he has worked on multiple government welfare schemes, employment
            programs, and infrastructure projects.
          </p>

          <h2>Achievements</h2>

          <ul>
            <li>Constructed 500+ Roads</li>
            <li>Developed 100 Government Schools</li>
            <li>Organized 50+ Health Camps</li>
            <li>Employment Programs for Youth</li>
          </ul>

          <h2>Election Manifesto</h2>

          <ul>
            <li>Employment Opportunities</li>
            <li>Women Safety</li>
            <li>Free Healthcare</li>
            <li>Digital Education</li>
            <li>Better Roads & Infrastructure</li>
          </ul>

        </div>

        {/* Right Side */}

        <div className="right-content">

          <h3>Rahul Sharma</h3>

          <img
            src="https://randomuser.me/api/portraits/men/10.jpg"
            alt="Candidate"
          />

          <table>

            <tbody>

              <tr>
                <th>Born</th>
                <td>15 August 1983</td>
              </tr>

              <tr>
                <th>Age</th>
                <td>42 Years</td>
              </tr>

              <tr>
                <th>Party</th>
                <td>BJJ Party</td>
              </tr>

              <tr>
                <th>Education</th>
                <td>MBA</td>
              </tr>

              <tr>
                <th>Profession</th>
                <td>Social Worker</td>
              </tr>

              <tr>
                <th>Experience</th>
                <td>15 Years</td>
              </tr>

              <tr>
                <th>State</th>
                <td>Uttar Pradesh</td>
              </tr>

              <tr>
                <th>Constituency</th>
                <td>Lucknow</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Party2;