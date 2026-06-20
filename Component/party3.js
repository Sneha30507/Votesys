import React from "react";

function Party3() {
  return (
    <div className="profile-page">

      <h1 className="profile-title">Priya Verma</h1>

      <div className="profile-content">

        {/* Left Side */}
        <div className="left-content">

          <p>
            <b>Priya Verma</b> is an Indian politician and social activist
            representing the <b>Women's Power Party</b>. She has dedicated
            her career to women's empowerment, education, healthcare, and
            equal opportunities. She has worked with several organizations
            to improve the lives of women and children.
          </p>

          <h2>Political Career</h2>

          <p>
            Priya Verma entered politics in 2012 with the vision of creating
            a safer and more equal society. She has led many awareness
            campaigns, education programs, and women empowerment initiatives.
          </p>

          <h2>Achievements</h2>

          <ul>
            <li>Started 200+ Women's Skill Development Centers</li>
            <li>Helped 50,000+ Women Become Self-Employed</li>
            <li>Established Free Education Programs for Girls</li>
            <li>Organized 100+ Women's Health Camps</li>
          </ul>

          <h2>Election Manifesto</h2>

          <ul>
            <li>Women Safety</li>
            <li>Free Higher Education for Girls</li>
            <li>Employment Opportunities for Women</li>
            <li>Free Healthcare for Mothers & Children</li>
            <li>Financial Support for Women Entrepreneurs</li>
          </ul>

        </div>

        {/* Right Side */}

        <div className="right-content">

          <h3>Priya Verma</h3>

          <img
            src="https://randomuser.me/api/portraits/women/12.jpg"
            alt="Candidate"
          />

          <table>
            <tbody>

              <tr>
                <th>Born</th>
                <td>12 January 1988</td>
              </tr>

              <tr>
                <th>Age</th>
                <td>38 Years</td>
              </tr>

              <tr>
                <th>Party</th>
                <td>Women's Power Party</td>
              </tr>

              <tr>
                <th>Education</th>
                <td>MA (Political Science)</td>
              </tr>

              <tr>
                <th>Profession</th>
                <td>Social Activist</td>
              </tr>

              <tr>
                <th>Experience</th>
                <td>12 Years</td>
              </tr>

              <tr>
                <th>State</th>
                <td>Delhi</td>
              </tr>

              <tr>
                <th>Constituency</th>
                <td>New Delhi</td>
              </tr>

            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
}

export default Party3;