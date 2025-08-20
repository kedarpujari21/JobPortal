import { Tabs } from "@mantine/core";
import { activeJobs } from "../PostedJob";
import PostedJobCard from "./PostedJobCard";


const PostedJob=()=>{
return <div className="w-1/6">
    <div className="font-semibold text-2xl mb-10 p-5">Posted Jobs</div>
    <div>
           <Tabs autoContrast variant="pills" defaultValue="active">
                <Tabs.List className="[&_button[aria-selected='false']]:bg-sky-400 font-semibold">
                    <Tabs.Tab value="active">Active[6]</Tabs.Tab>
                    <Tabs.Tab value="draft">Drafted[2]</Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value="active">
                         <div className="flex flex-col gap-5 my-3 mx-3">
                            {
                                activeJobs.map((activeJob,index)=><PostedJobCard key={index} {...activeJob}/> )
                            }
                         </div>
                </Tabs.Panel>
                <Tabs.Panel value="draft">
                           s
                </Tabs.Panel>
            </Tabs>
    </div>
</div>
}
export default PostedJob;