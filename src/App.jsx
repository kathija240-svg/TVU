import { useState, useEffect } from "react";
const JOBS = [
  {id: 1, title: "Frontend developer", company: "TCS", role: "Developer", location: "Chennai", salary: "6 LPA", desc: "React, JS, CSS needed. 0-2 yrs exp."},
  {id: 2, title: "Data Analyst", company: "Zoho", role: "Analyst", location: "Bangalore", salary: "8 LPA", desc: "SQL, Python, Excel. Freshers ok."},
  {id: 3, title: "Backend Developer", company: "Infosys", role: "Developer", location: "Chennai", salary: "7 LPA", desc: "Node.js, MongoDB, APIs."},
  {id: 4, title: "UI/UX Designer", company: "Freshworks", role: "Designer", location: "Chennai", salary: "9 LPA", desc: "Figma, Adobe XD, Prototyping."},
  {id: 5, title: "QA Engineer", company: "Wipro", role: "Tester", location: "Hyderabad", salary: "5 LPA", desc: "Manual + Selenium testing."}
];

function App() {
  const [jobs] = useState(JOBS);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");
  const [location, setLocation] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  
  const roles = ["All",...new Set(jobs.map(j => j.role))];
  const locations = ["All",...new Set(jobs.map(j => j.location))];

  const filteredJobs = jobs.filter(job => {
    const matchSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
                        job.company.toLowerCase().includes(search.toLowerCase());
    const matchRole = role === "All" || job.role === role;
    const matchLoc = location === "All" || job.location === location;
    return matchSearch && matchRole && matchLoc;
  });

  const toggleBookmark = (id) => {
    setBookmarks(prev =>
      prev.includes(id)? prev.filter(b => b!== id) : [...prev, id]
    );
  };

  return (
    <div style={{padding: "15px", maxWidth: "800px", margin: "auto"}}>
      <h1>Placement Portal</h1>

      <div style={{display: "flex", gap: "15px", marginBottom: "20px", flexWrap: "wrap"}}>
        <input
          placeholder="Search jobs, company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{padding: "8px", flex: "1"}}
        />
        <select value={role} onChange={(e) => setRole(e.target.value)} style={{padding: "8px"}}>
          {roles.map(r => <option key={r}>{r}</option>)}
        </select>
        <select value={location} onChange={(e) => setLocation(e.target.value)} style={{padding: "8px"}}>
          {locations.map(l => <option key={l}>{l}</option>)}
        </select>
      </div>

      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px"}}>
        <div>
          <h3>Jobs Found: {filteredJobs.length}</h3>
          {filteredJobs.length === 0 && <p>No jobs match your filters</p>}
          {filteredJobs.map(job => (
            <div key={job.id} style={{border: "1px solid #ccc", padding: "12px", marginBottom: "10px", borderRadius: "8px"}}>
              <h4>{job.title} @ {job.company}</h4>
              <p>{job.location} • {job.salary} • {job.role}</p>
              <button onClick={() => setSelectedJob(job)}>View Details</button>
              <button onClick={() => toggleBookmark(job.id)} style={{marginLeft: "8px"}}>
                {bookmarks.includes(job.id)? "★ Saved" : "☆ Save"}
              </button>
            </div>
          ))}
        </div>
        <div style={{border: "1px solid #ddd", padding: "15px", borderRadius: "8px", minHeight: "300px"}}>
          {selectedJob? (
            <>
              <h2>{selectedJob.title}</h2>
              <h3>{selectedJob.company}</h3>
              <p><b>Role:</b> {selectedJob.role}</p>
              <p><b>Location:</b> {selectedJob.location}</p>
              <p><b>Salary:</b> {selectedJob.salary}</p>
              <p><b>Description:</b> {selectedJob.desc}</p>
              <button onClick={() => toggleBookmark(selectedJob.id)}>
                {bookmarks.includes(selectedJob.id)? "Remove Bookmark" : "Bookmark Job"}
              </button>
            </>
          ) : (
            <p>Click "View Details" on a job to see more</p>
          )}
        </div>
      </div>
      {bookmarks.length > 0 && (
        <div style={{marginTop: "30px"}}>
          <h3>Bookmarked Jobs</h3>
          {jobs.filter(j => bookmarks.includes(j.id)).map(j => (
            <span key={j.id} style={{marginRight: "10px", padding: "5px 10px", background: "#eee", borderRadius: "5px"}}>
              {j.title}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;