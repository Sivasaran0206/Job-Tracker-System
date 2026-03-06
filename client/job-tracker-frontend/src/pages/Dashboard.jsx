import { useEffect,useState } from "react";
import API from "../services/api";
import JobList from "../components/JobList";

function Dashboard(){

  const [jobs,setJobs] = useState([]);

  const fetchJobs = async()=>{

    const res = await API.get("/jobs");

    setJobs(res.data.data);

  }

  useEffect(()=>{
    fetchJobs();
  },[])

  return(

    <div>

      <h2>My Jobs</h2>

      <JobList jobs={jobs}/>

    </div>

  )
}

export default Dashboard;