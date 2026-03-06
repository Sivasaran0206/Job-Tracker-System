import { deleteJob } from "../services/api";

function JobCard({ job, refreshJobs }) {
  const handleDelete = async () => {
    await deleteJob(job._id);
    refreshJobs();
  };

  return (
    <div className="job-card">
      <h3>{job.company}</h3>
      <p>{job.position}</p>
      <p>Status: {job.status}</p>

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default JobCard;