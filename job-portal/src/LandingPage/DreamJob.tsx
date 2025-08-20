import { Avatar, TextInput } from "@mantine/core";
import { Search } from "tabler-icons-react";

const DreamJob=()=>{

    return(
        /*Main div*/
    <div className="flex items-center px-17">
         {/*left div   we are diving the left div into three columns*/}
         <div className="flex flex-col w-[45%] gap-4">
             {/*left chid div 1*/}
             <div className="text-5xl font-bold text-indigo-100 leading-12">
                  Land the Job <span className="text-indigo-400"><br/>You Deserve</span>
             </div>

             {/*left child div 2*/}
             <div className="text-indigo-200 text-2xl">
                 Explore top opportunities tailored to your skills and passion.
             </div>

             {/*left child div 3*/}
             <div className="flex items-center gap-3 mt-5">
                <TextInput
                    className="bg-indigo-300 text-indigo-800 rounded-lg p-1 px-2 [&_input]:: text-indogo-500 "
                    variant="unstyled"
                    label="Job Title"
                    placeholder="Developer"
                />

                
                <TextInput
                    className="bg-indigo-300 text-indigo-800 rounded-lg p-1 px-2 [&_input]:: text-indogo-500"
                    variant="unstyled"
                    label="Job Type"
                    placeholder="Full Time"
                />
                   {/*Button search*/}
                   <div className="flex items-center justify-center bg-indigo-200 p-6 rounded-full text-indigo-900 hover:bg-sky-700 cursor-pointer">
                       <Search/>
                   </div>
 
             </div>
         </div>

         {/*right div*/}
         <div className="w-[30%] flex flex-col items-center justify-center">
            <div className="w-[39rem] ml-85 relative">
             <img src="/public/landingImage.png" alt="" className="w-full h-auto"/>

                <div className="absolute w-fit top-[30%] left-[10%]  z-10 bg-white/20 border-indigo-500 border rounded-lg p-3 backdrop-blur-md shadow-md cursor-pointer">
                    <div className="text-center mb-2 text-sky-200">20K+ Got Job</div>
                    <Avatar.Group>
                      <Avatar src="image.png" />
                      <Avatar src="image.png" />
                      <Avatar src="image.png" />
                      <Avatar>+10</Avatar>
                    </Avatar.Group>
                </div>

                <div className="absolute w-fit top-[30%] right-[3%] z-10 bg-white/20 border-indigo-500 border rounded-lg p-3 backdrop-blur-md shadow-md">
                    <div className="cursor-pointer">
                        <div className="w-12 h-12 p-2 border rounded-lg">
                         <img src="public/facebook.png" alt=""/>
                        </div>
                        <div className="flex gap-3 text-sky-300">
                             <span>1 Day Ago</span>
                             <span>100+ Applicants</span>
                        </div>
                    </div>
                </div>
            </div>
        </div> 

    </div>
    )
}
export default DreamJob;