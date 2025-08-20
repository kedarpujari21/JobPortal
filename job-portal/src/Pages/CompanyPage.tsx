import { Button, Divider } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "tabler-icons-react";
import Company from "../CompanyProfile/Company";
import SimilarCompanies from "../CompanyProfile/SimilarCompanies";

const CompanyPage=()=>{
    const navigate = useNavigate();
   return <div className="min-h-[100vh] bg-indigo-950 font-['poppins']"> 
        <Divider size="sm" orientation="horizontal" mx="md" />
        {/*()=>navigate(-1) here, -1 means it will go to previous page */}
          <Button leftSection={<ArrowLeft size={20}/>} onClick={()=>navigate(-1)} className="!border !border-sky-200 !text-sky-200 !mt-3 !ml-4" variant="light">Back</Button>

        <div className="flex gap-8 mt-5">
             <Company/>
             <SimilarCompanies/>
        </div>

    </div>

}
export default CompanyPage;