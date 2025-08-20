import { Divider, RangeSlider, Slider } from "@mantine/core";
import { dropdownData } from "../JobData";
import MultiInput from "./MultiInput";
import { useState } from "react";

const SearchBar=()=>{
   const [value, setValue] = useState<[number,number]>([1,100]);
 return <div className="flex justify-evenly  py-12">

            {
               dropdownData.map((item,index)=><><div key={index} className="w-1/5">
                <MultiInput {...item}/>
               </div>
               <Divider size="xl" orientation="vertical" />
               </>)
            }
            <div className="w-1/5 py-1 [&_.mantine-Slider-label]:!translate-y-12">
            <div className="flex justify-between mx-2">
               <div>Salary</div>
               <div>&#8377;{value[0]} LPA - &#8377;{value[1]} LPA</div>
            </div>
               <RangeSlider color="skyGlow.4" size="sm" value={value} onChange={setValue} mx="md"/>
            </div>
 </div>
}
export default SearchBar;