import { useState } from "react";
import { createJob } from "../services/api";

function JobForm({ refreshJobs }) {
  const [job, setJob] = useState({
    company: "",
    position: "",
    status: "applied",
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createJob(job);
    setJob({ company: "", position: "", status: "applied" });
    refreshJobs();
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <input
        name="company"
        placeholder="Company"
        value={job.company}
        onChange={handleChange}
        required
      />

      <input
        name="position"
        placeholder="Position"
        value={job.position}
        onChange={handleChange}
        required
      />

      <select name="status" value={job.status} onChange={handleChange}>
        <option value="applied">Applied</option>
        <option value="interview">Interview</option>
        <option value="offer">Offer</option>
        <option value="rejected">Rejected</option>
      </select>

      <button type="submit">Add Job</button>
    </form>
  );
}

export default JobForm;