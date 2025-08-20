import { Button, TagsInput } from "@mantine/core";
import { fields } from "../PostJobData";
import SelectInput from "./SelectInput";
import TextEditor from "./TextEditor";

const PostJob=()=>{
    const select=fields;
 return <div className="w-4/5 mx-auto">
        <div className="font-semibold text-2xl mt-9 mb-10">Drop A Job</div>  

        <div className="flex flex-col gap-9">
            <div className="flex gap-10 [&>*]:w-1/2 [&_input]:!bg-indigo-950">  {/*[&>*] this is used to access all the child elments of parent div i.e. all the tags inside div tag */}
              {/*Form Content */}
              <SelectInput {...select[0]}/> {/*The data from first index from fields array i.e. Job Title */} 
              <SelectInput {...select[1]}/> {/*The data from second index from fields array i.e. Company */} 
            </div> 

            <div className="flex gap-10 [&>*]:w-1/2 [&_input]:!bg-indigo-950">
              {/*Form Content */}
              <SelectInput {...select[2]}/> {/*The data from third index from fields array i.e. Experience */} 
              <SelectInput {...select[3]}/> {/*The data from fourth index from fields array i.e. Job Type */} 
            </div> 

            <div className="flex gap-10 [&>*]:w-1/2 [&_input]:!bg-indigo-950">
              {/*Form Content */}
              <SelectInput {...select[4]}/> {/*The data from fifth index from fields array i.e. Location */} 
              <SelectInput {...select[5]}/> {/*The data from Sixth index from fields array i.e. Salary */} 
            </div>

            <TagsInput withAsterisk label="Skills" placeholder="Enter Skills" splitChars={[',', ' ', '|']} clearable acceptValueOnBlur />

            <div>
                {/*Job Description Text Editor */}
                <div className="font-medium text-1xl mt-2 mb-2">Job Description</div>
                <TextEditor/>
            </div>

            <div className="flex gap-5">
              <Button className="!border !border-sky-200 !text-sky-200 mt-3 ml-4" variant="light">Post Job</Button>
              <Button className="!border !border-sky-200 !text-sky-200 mt-3 ml-4" variant="outline">Save As Draft</Button>
            </div>
       </div>
 </div>
} 
export default PostJob;