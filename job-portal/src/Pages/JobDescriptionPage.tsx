import { Button, Divider } from "@mantine/core";
import { Link } from "react-router-dom";
import {ArrowLeft} from "tabler-icons-react";
import JobDescription from "../JobDescription/JobDescription";
import RecommendedJobs from "../JobDescription/RecommendedJobs";

const JobDescriptionPage=()=>{
return <div className="min-h-[100vh] bg-indigo-950 font-['poppins']"> 
        <Divider size="sm" orientation="horizontal" mx="md" />
        <Link to="/find-jobs">
          <Button leftSection={<ArrowLeft size={20}/>} className="!border !border-sky-200 !text-sky-200 mt-3 ml-4" variant="light">Back</Button>
        </Link>

        <div className="flex gap-8 mt-5 justify-around">
            <JobDescription/>
            <RecommendedJobs/>
        </div>

    </div>
}
export default JobDescriptionPage;