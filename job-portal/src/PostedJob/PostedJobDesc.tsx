import { Badge, Tabs } from "@mantine/core";
import JobDescription from "../JobDescription/JobDescription";
import TalentCard from "../FindTalent/TalentCard";
import { talents } from "../TalentData";

const PostedJobDesc=()=>{

    return <div className="px-5 w-3/4">
              <div className="font-semibold text-2xl p-5 flex items-center gap-3">Software Engineer <Badge size="sm" variant="light" color="blue">Badge</Badge></div>
              <div className="font-medium mb-5 text-sm text-sky-100 mx-5">Pune, India</div>

                <div>
                    <Tabs variant="outline" radius="lg" defaultValue="overview">
                            <Tabs.List className="[&_button]:!text-lg !text-sky-200 mb-5 font-semibold [&_button[data-active='true']]:!text-indigo-400">
                                 <Tabs.Tab value="overview">Overview</Tabs.Tab>
                                 <Tabs.Tab value="applicants">Applicants</Tabs.Tab>
                                 <Tabs.Tab value="invited">Invited</Tabs.Tab>
                            </Tabs.List>

                            <Tabs.Panel value="overview" className="[&>div]:w-full">
                                <JobDescription edit/>
                            </Tabs.Panel>

                            <Tabs.Panel value="applicants">
                                <div className="mt-10 flex flex-wrap gap-5 w-full">
                                    {
                                        talents.map((talent,index)=> index < 6 && <TalentCard key={index} {...talent} invited/>)
                                     }
                                </div>
                            </Tabs.Panel>

                            <Tabs.Panel value="invited">
                                t
                            </Tabs.Panel>
                        </Tabs>
                </div>

           </div>
}
export default PostedJobDesc;