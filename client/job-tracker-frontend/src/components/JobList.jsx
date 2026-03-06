import JobCard from "./JobCard";

function JobList({ jobs, refreshJobs }) {
  return (
    <div className="job-list">
      {jobs.map((job) => (
        <JobCard key={job._id} job={job} refreshJobs={refreshJobs} />
      ))}
    </div>
  );
}

export default JobList;