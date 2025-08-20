import { Button, Divider } from "@mantine/core";
import { Briefcase, MapPin } from "tabler-icons-react";
import TalentExperienceCard from "./TalentExperienceCard";
import TalentCertificationCard from "./TalentCertificationCard";

const Profile=(props:any)=>{
return <div className="w-2/3">
           <div className="relative">
               <img className="w-full h-auto mt-3 mx-4 rounded-t-2xl" src="/Profile/banner.png" alt=""/>
               <img className="w-48 h-48 mt-3 mx-4 rounded-full -bottom-1/5 absolute left-3 border-7 border-sky-500" src="/avatar.png" alt=""/>
           </div>
           <div className="px-3 mt-15">
                    <div className="text-3xl font-semibold flex justify-between items-center">{props.name}
                        <Button className="!border !border-sky-200 !text-sky-200" variant="light">Message</Button>
                    </div>
                    <div className="text-1xl flex gap-2 items-center"><Briefcase className="h-5 w-5"/>{props.role} &bull; {props.company}</div>
                    <div className="text-sm flex gap-2 items-center">
                        <MapPin className="h-5 w-5"/> {props.location}
                    </div>
            </div>

            <Divider size="sm" orientation="horizontal" mx="md" my="xl"/>
       
            <div className="">
                <div className="text-2xl font-semibold mx-3">About</div>
                <div className="mx-3 text-sm text-justify">
                    {props.about}
                </div>
            </div>

            <Divider size="sm" orientation="horizontal" mx="md" my="xl"/>
       
            <div className="">
                <div className="text-2xl font-semibold mx-3">Skills</div>
                <div className="mx-3 flex flex-wrap gap-1">
                    {
                        props.skills.map((skill:any,index:any)=><div key={index} className="bg-sky-600 text-sm bg-opacity-15 rounded-3xl text-sky-100 px-3 py-1">{skill}</div>)
                    }    
                </div>
            </div>

             <Divider size="sm" orientation="horizontal" mx="md" my="xl"/>
              <div className="">
                <div className="text-2xl font-semibold mx-3 mb-5">Experience</div>

                <div className="flex flex-col gap-7">
                       {
                        props.experience.map((exp:any,index:any)=><TalentExperienceCard key={index} {...exp}/>)
                       }
                </div>
                 
              </div>   

              <Divider size="sm" orientation="horizontal" mx="md" my="xl"/>
              <div className="">
                <div className="text-2xl font-semibold mx-3 mb-5">Certifications</div>
                <div className="flex flex-col gap-7">
                       {
                        props.certifications.map((certifiation:any,index:any)=><TalentCertificationCard key={index} {...certifiation}/>)
                       }
                </div>
              </div>           
      </div>
}
export default Profile;