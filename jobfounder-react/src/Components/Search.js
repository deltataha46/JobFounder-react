import JobCard from "./JobCard";

function Search() {
  return (
    <div className="search-section">
      <h2>What kind of job are you looking for?</h2>

      <input type="text" placeholder="Job Title or Company..." />

      <select>
        <option>Job's Group</option>
        <option>Medical</option>
        <option>Management</option>
        <option>Technology</option>
      </select>

      <select>
        <option>Choose your city</option>
        <option>Tehran</option>
        <option>Rasht</option>
        <option>Shiraz</option>
      </select>

      <h2>The latest job postings for you</h2>
      <p>Tailored to your interests</p>

      <div className="jobs-container">
        <JobCard
          title="Nurse"
          company="Good Nurse"
          location="Kennedy Hospital"
          time="10 days ago"
        />

        <JobCard
          title="Bank Manager"
          company="Fleeca Bank"
          location="Tehran"
          time="12 days ago"
        />

        <JobCard
          title="Football Player"
          company="Football Club"
          location="Sabzevar"
          time="101 days ago"
        />

        <JobCard
          title="Barber"
          company="Barbershop"
          location="Tehran"
          time="5 days ago"
        />

        <JobCard
          title="Attender"
          company="Air 403"
          location="Iran"
          time="8 days ago"
        />

        <JobCard
          title="Garson"
          company="Frankiy Restaurant"
          location="Tehran"
          time="2 days ago"
        />
      </div>
    </div>
  );
}

export default Search;
