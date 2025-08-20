import { Button, Divider } from "@mantine/core";
import { Link } from "react-router-dom";
import { ArrowLeft } from "tabler-icons-react";
import ApplyJobComp from "../ApplyJob/ApplyJobComp";

const ApplyJobPage=()=>{
return <div className="min-h-[100vh] bg-indigo-950 font-['poppins']"> 
        <Divider size="sm" orientation="horizontal" mx="md" />
        <Link to="/jobs">
          <Button leftSection={<ArrowLeft size={20}/>} className="!border !border-sky-200 !text-sky-200 mt-3 ml-5" variant="light">Back</Button>
        </Link>
        <ApplyJobComp/>
    </div>
}
export default ApplyJobPage;