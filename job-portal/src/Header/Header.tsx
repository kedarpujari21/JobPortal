import { Avatar, Indicator } from "@mantine/core";
import {Briefcase,BellRinging,Settings} from "tabler-icons-react";
import NavLinks from "./NavLinks";

const Header=()=>{
 return <div className="w-full  bg-indigo-950 px-8 text-white h-22 flex justify-between items-center font-['poppins']">

         <div className="flex gap-2 items-center  text-sky-400">
            <Briefcase className="h-7 w-7"/>
            <div className="text-2xl font-semibold">
             JobNest
            </div>    
         </div>

         {/*Navbar*/}
         {NavLinks()}

         <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
                <div>Kedar</div>
                 <Avatar src="avatar.png" alt="it's me" />
            </div>

            <div className="flex items-center gap-2 bg-indigo-900 p-1.5 rounded-full">
                <Settings/>
            </div>
            <div className="flex items-center gap-2  bg-indigo-900 p-1.5 rounded-full">
                <Indicator color="skyGlow.4" offset={4} size={7} processing>
                  <BellRinging/>
                </Indicator>
            </div>
         </div>
 </div>
}

export default Header;