import { Bookmark, Clock } from "tabler-icons-react";
import { Divider, Text } from '@mantine/core';
import { Link } from "react-router-dom";
const JobCard=(props:any)=>{
 return <Link to="/jobs" className="bg-indigo-900 w-72 p-3 rounded-xl flex flex-col gap-2 cursor-pointer hover:shadow-[0_0_5px_1px_yellow] !shadow-sky-100">
          <div className="flex items-center justify-between">
            <div className="flex gap-3 items-center">
                <div className="p-2 bg-indigo-800 rounded-md">
                    <img className="h-10" src={`/Icons/${props.company}.png`} alt=""/>
                </div>
                <div className="font-semibold">
                    <div>{props.jobTitle}</div>
                    <div className="txt-xs text-sky-100">{props.company} &#x2022; {props.applicants} Applicant</div>
                </div>
            </div>
            <Bookmark className="cursor-pointer text-sky-50"/>
          </div>


           <div className="flex gap-2 py-4">
               <div className="p-2 bg-indigo-600 rounded-lg text-xs text-sky-100 ">{props.experience}</div>
               <div className="p-2 bg-indigo-600 rounded-lg text-xs text-sky-100 ">{props.jobType}</div>
               <div className="p-2 bg-indigo-600 rounded-lg text-xs text-sky-100 ">{props.location}</div>
           </div>

          
              <Text className="!text-xs text-justify !text-sky-100" lineClamp={3}>
                {props.description}
              </Text>
          
             <Divider className="my-3" size="sm"  orientation="horizontal" color="skyGlow.1"/>

           <div className="flex justify-between items-center text-1xl text-sky-100 font-semibold">
               <div>
                  &#8377;{props.package} 
               </div>
               <div className="flex gap-2 items-center">
                <Clock className="h-5 w-5"/> {props.postedDaysAgo} days Ago.
               </div>
           </div>
 </Link>
}
export default JobCard;