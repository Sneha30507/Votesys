import React from "react";

function Party4() {
  return (
    <div className="profile-page">

      <h1 className="profile-title">Dr. Amit Singh</h1>

      <div className="profile-content">

        {/* Left Side */}
        <div className="left-content">

          <p>
            <b>Dr. Amit Singh</b> is an Indian doctor and politician
            representing the <b>SST Party</b>. He has worked for over
            18 years to improve public healthcare, promote affordable medical
            treatment, and expand healthcare facilities in rural and urban
            areas.
          </p>

          <h2>Political Career</h2>

          <p>
            Dr. Amit Singh entered politics with the goal of making quality
            healthcare accessible to every citizen. He has introduced several
            health awareness campaigns, vaccination drives, and hospital
            development projects.
          </p>

          <h2>Achievements</h2>

          <ul>
            <li>Established 50+ Government Health Centers</li>
            <li>Organized 200+ Free Medical Camps</li>
            <li>Provided Free Health Checkups for 1 Lakh+ Citizens</li>
            <li>Improved Emergency Ambulance Services</li>
            <li>Promoted Digital Healthcare Facilities</li>
          </ul>

          <h2>Election Manifesto</h2>

          <ul>
            <li>Free Healthcare for Low-Income Families</li>
            <li>24×7 Emergency Medical Services</li>
            <li>Modern Government Hospitals</li>
            <li>Free Vaccination Programs</li>
            <li>Affordable Medicines for Everyone</li>
            <li>Mobile Medical Units for Rural Areas</li>
          </ul>

        </div>

        {/* Right Side */}
        <div className="right-content">

          <h3>Dr. Amit Singh</h3>

          <img
            src="https://randomuser.me/api/portraits/men/22.jpg"
            alt="Healthcare Candidate"
          />

          <table>
            <tbody>

              <tr>
                <th>Born</th>
                <td>22 April 1981</td>
              </tr>

              <tr>
                <th>Age</th>
                <td>45 Years</td>
              </tr>

              <tr>
                <th>Party</th>
                <td>SST Party</td>
              </tr>

              <tr>
                <th>Education</th>
                <td>MBBS, MD</td>
              </tr>

              <tr>
                <th>Profession</th>
                <td>Doctor & Politician</td>
              </tr>

              <tr>
                <th>Experience</th>
                <td>18 Years</td>
              </tr>

              <tr>
                <th>State</th>
                <td>Maharashtra</td>
              </tr>

              <tr>
                <th>Constituency</th>
                <td>Mumbai Central</td>
              </tr>

            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
}

export default Party4;