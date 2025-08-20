import { ActionIcon, Button, Divider } from "@mantine/core";
import { Link } from "react-router-dom";
import { Adjustments, Bookmark, MapPin } from "tabler-icons-react";
import { card, description, skills } from "../JobDescriptionData";
//@ts-ignore
import DOMPurify from 'dompurify';

const JobDescription=(props:any)=>{
    
    const data=DOMPurify.sanitize(description);
    return <div className="w-2/3">
            <div className="flex items-center justify-between">
                        <div className="flex gap-3 items-center mx-5">
                            <div className="p-3 bg-sky-50 rounded-lg">
                                <img className="h-20" src={`/Icons/Google.png`} alt=""/>
                            </div>
                            <div className="font-semibold ">
                                <div className="text-2xl">Software Developer</div>
                                <div className="txt-lg text-sky-100">Google &#x2022; 3 days ago &#x2022; 30 Applicant</div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Link to="/apply-job">
                               <Button className="!border !border-sky-200 !text-sky-200 mt-3 ml-4" variant="light">{props.edit?"Edit":"Apply"}</Button>
                            </Link> 
                           {props.edit?<Button className="!border !border-sky-200 !text-sky-200 mt-3 ml-4" variant="outline">Delete</Button>:<Bookmark className="cursor-pointer text-sky-50 mt-3"/>}
                        </div>    
             </div>
             <Divider size="sm" orientation="horizontal" mx="md" className="mt-5"/>

             <div className="flex justify-between">
                {
                    card.map((item:any,index:any)=>
                    <div key={index} className="flex flex-col items-center">
                      <ActionIcon className="!h-12 !w-12 mt-5 mx-5 !text-sky-100" variant="light" size="lg" radius="xl" aria-label="Settings">
                      <item.icon size={30}/>
                      </ActionIcon>
                         <div className="text-sm text-sky-100">{item.name}</div>
                         <div className="font-semibold mx-2">{item.value}</div>
                   </div>)
                }
                
             </div>

             <Divider size="sm" orientation="horizontal" mx="md" className="mt-5"/>

             <div>
                <div className="text-2xl font-semibold mt-4 mx-4 text-sky-100">Required Skills</div>

                <div className="flex flex-wrap gap-4">
                    {
                     skills.map((skill:any,index:any)=><ActionIcon key={index} className="!h-fit !w-fit font-medium mt-5 !text-sky-100" variant="light" size="lg" p="xs" radius="xl" aria-label="Settings">
                      {skill}
                      </ActionIcon>)
                    }
                </div>
             </div>

             <Divider size="sm" orientation="horizontal" mx="md" className="mt-5"/>
             <div className="mx-3 [&_h4]:text-xl [&_h4]:my-4 [&_h4]:font-semibold [&_h4]:text-sky-100 [&_p]:text-justify [&_p]:text-sky-50 [&_ul]:text-sky-50" dangerouslySetInnerHTML={{__html:data}}>
                      
             </div>

             <Divider size="sm" orientation="horizontal" mx="md" className="mt-5"/>

            <div>
                {/*Company Card */}
               <div className="text-2xl font-semibold mt-4 mx-4 text-sky-100">Who Are We??</div>
                <div className="flex items-center justify-between mt-3">
                        <div className="flex gap-3 items-center mx-5">
                            <div className="p-3 bg-sky-50 rounded-lg">
                                <img className="h-9" src={`/Icons/Google.png`} alt=""/>
                            </div>
                            <div className="font-semibold ">
                                <div className="text-xl">Google</div>
                                <div className="txt-sm text-sky-100">50K+ Employees</div>
                            </div>
                        </div>
                            <Link to="/company">
                               <Button className="!border !border-sky-200 !text-sky-200 mt-3 ml-4" variant="light">Company Page</Button>
                            </Link>     
                  </div>
                  <div className="mx-3 mt-3 text-sky-100 text-justify">Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                    Iusto mollitia distinctio eius autem? Nihil, dolor architecto suscipit ea quo doloribus sequi dolore provident explicabo adipisci, aperiam eum saepe odit deleniti. 
                    Pariatur soluta rem deleniti asperiores amet fugiat eos! Dolorem, molestias?
                  </div>
          </div>

    </div>
}
export default JobDescription;