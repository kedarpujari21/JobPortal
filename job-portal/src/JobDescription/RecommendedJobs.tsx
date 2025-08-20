import JobCard from "../FindJobs/JobCard";
import { jobList } from "../JobData";

const RecommendedJobs=()=>{

    return <div>
        <div className="text-xl font-semibold mb-5 text-sky-100">Jobs Spotlight</div>
        <div className="flex flex-col flex-wrap gap-5">
            {jobList.map((job:any,index:any)=> index<4 && <JobCard key={index} {...job}/>)}
        </div>
    </div>
}
export default RecommendedJobs;