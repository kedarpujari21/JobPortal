import { Avatar, Divider, Tabs } from "@mantine/core";
import { MapPin } from "tabler-icons-react";
import AboutCompany from "./AboutCompany";
import CompanyJobs from "./CompanyJobs";
import CompanyEmployees from "./CompanyEmployees";

const Company=()=>{

    return <div className="w-2/3">

        <div className="relative">
                       <img className="w-full h-auto mt-3 mx-4 rounded-t-2xl" src="/Profile/banner.png" alt=""/>
                       <img className="w-38 h-38 mt-3 mx-4 rounded-full -bottom-1/5 absolute left-3 border-7 border-sky-500" src="/Icons/Google.png" alt=""/>
                   </div>
                   <div className="px-3 mt-13 mx-10">
                            <div className="text-3xl font-semibold flex justify-between items-center">Google
                                <Avatar.Group>
                                    <Avatar src="avatar.png" />
                                    <Avatar src="avatar.png" />
                                    <Avatar src="avatar.png" />
                                    <Avatar>+5K</Avatar>
                                </Avatar.Group>
                            </div>
                            <div className="text-sm flex gap-2 items-center">
                                <MapPin className="h-5 w-5"/> Pune, India
                            </div>
                    </div>
        
                    <Divider size="sm" orientation="horizontal" mx="md" my="xl"/>
                    <div>
                        <Tabs variant="outline" radius="lg" defaultValue="about">
                            <Tabs.List className="[&_button]:!text-lg !text-sky-200 mb-5 font-semibold [&_button[data-active='true']]:!text-indigo-400">
                                 <Tabs.Tab value="about">About</Tabs.Tab>
                                 <Tabs.Tab value="jobs">Jobs</Tabs.Tab>
                                 <Tabs.Tab value="employees">Employees</Tabs.Tab>
                            </Tabs.List>

                            <Tabs.Panel value="about"><AboutCompany/></Tabs.Panel>
                            <Tabs.Panel value="jobs"><CompanyJobs/></Tabs.Panel>
                            <Tabs.Panel value="employees"><CompanyEmployees/></Tabs.Panel>
                        </Tabs>
                    </div>
               
    </div>
}
export default Company;