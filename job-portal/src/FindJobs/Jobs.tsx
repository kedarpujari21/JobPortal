import { jobList } from "../JobData";
import JobCard from "./JobCard";
import Sort from "./Sort";

const Jobs=()=>{
   return <div className="px-3">
     <div className="flex justify-between">
        <div className="text-3xl font-semibold">Featured Jobs</div>
        <Sort/>
     </div>

        <div className="mt-10 flex flex-wrap gap-5">
          {
            jobList.map((job,index)=><JobCard key={index} {...job}/>)
          }
        </div>
   </div>
}
export default Jobs;