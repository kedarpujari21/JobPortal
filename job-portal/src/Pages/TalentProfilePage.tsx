import { Button, Divider } from "@mantine/core";
import { Link } from "react-router-dom";
import { ArrowLeft } from "tabler-icons-react";
import Profile from "../TalentProfile/Profile";
import { profile } from "../TalentData";
import RecommendTalent from "../TalentProfile/RecommendTalent";


const TalentProfilePage=()=>{
return <div className="min-h-[100vh] bg-indigo-950 font-['poppins']"> 
        <Divider size="sm" orientation="horizontal" mx="md" />
        <Link to="/find-talent">
          <Button leftSection={<ArrowLeft size={20}/>} className="!border !border-sky-200 !text-sky-200 mt-3 ml-4" variant="light">Back</Button>
        </Link>

        <div className="flex gap-8 mt-5">
             <Profile {...profile[0]}/>
             <RecommendTalent/>
        </div>

    </div>
}
export default TalentProfilePage;