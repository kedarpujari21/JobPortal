import { Calendar,  Heart, MapPin } from "tabler-icons-react";
import { Avatar, Button, Divider, Modal, Text } from '@mantine/core';
import { Link } from "react-router-dom";
import { useDisclosure } from "@mantine/hooks";
import { DateInput, TimeInput } from '@mantine/dates';
import { useRef, useState } from "react";
const TalentCard=(props:any)=>{
 
  const [opened, { open, close }] = useDisclosure(false);

  const [value, setValue] = useState<string | null>(null);

  const inputRef=useRef<HTMLInputElement>(null);

  

 return <div className="bg-indigo-900 w-96 p-3 rounded-xl flex flex-col gap-2 cursor-pointer hover:shadow-[0_0_5px_1px_yellow] !shadow-sky-100">
          <div className="flex items-center justify-between">
            <div className="flex gap-3 items-center">
                <div className="p-2 bg-indigo-800 rounded-full">
                    <Avatar size="lg" src={`/{props.image}.png`} alt=""/>
                </div>
                <div className="font-semibold">
                    <div>{props.name}</div> {/*Name*/}
                    <div className="text-sm text-sky-100">{props.role} &#x2022; {props.company}</div>
                </div>
            </div>
            <Heart size={38} className="cursor-pointer text-sky-50"/>
          </div>


           <div className="flex gap-2 py-4">

            {
                props.topSkills?.map((skill:any,index:any)=><div key={index} className="p-2 bg-indigo-600 rounded-lg text-xs text-sky-100 ">{skill}</div>)
            }
           </div>

          
              <Text className="!text-xs text-justify !text-sky-100" lineClamp={3}>
                {props.about}
              </Text>
          
             <Divider className="my-3" size="sm"  orientation="horizontal" color="skyGlow.1"/>

           <div className="flex justify-between items-center text-1xl text-sky-100 font-semibold">
               <div>
                 {props.expectedCtc} 
               </div>
               <div className="flex gap-2 items-center">
                <MapPin className="h-5 w-5"/> {props.location}
               </div>
           </div>
           <Divider className="my-3" size="sm"  orientation="horizontal" color="skyGlow.1"/>

           <div className="flex [&>*]:w-1/2 [&>*]:p-2">
              <Link to="/talent-profile">
                <Button className="!border !border-sky-200 !text-sky-200" variant="outline" fullWidth>Profile</Button>
              </Link>
              <div>
                 {props.invited?<Button onClick={open} className="!border !border-sky-200 !text-sky-200" variant="light" fullWidth rightSection={<Calendar className="text-sky-100 w-5 h-5"/>}>Schedule</Button>:<Button className="!border !border-sky-200 !text-sky-200" variant="light" fullWidth>Message</Button>}
              </div>
           </div>
           <Modal opened={opened} onClose={close} title="Pick Interview Time" centered>
              <div className="flex flex-col gap-3">
                <DateInput value={value} minDate={new Date()} onChange={setValue} label="Date" placeholder="Enter Date" />
                <TimeInput label="Pick Time" ref={inputRef} onClick={()=> inputRef.current?.showPicker()} />
                <Button className="!border !border-sky-200 !text-sky-200" variant="light" fullWidth>Schedule</Button>
              </div>
           </Modal>
 </div>
}
export default TalentCard;