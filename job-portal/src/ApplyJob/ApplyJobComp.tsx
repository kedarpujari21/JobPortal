import { Button, Divider, FileInput, NumberInput, Textarea, TextInput, Notification, LoadingOverlay} from "@mantine/core";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Paperclip} from "tabler-icons-react";

const ApplyJobComp=()=>{

    const [preview,setPreview]=useState(false);
    const [submit,setSubmit]=useState(false);
    const [sec,setSec]=useState(5);
    const navigate=useNavigate();

    const handlePreview=()=>{
        setPreview(!preview); // if preview is false then it becomes true and vice versa. afer click on preview button.
       window.scrollTo({top:0,behavior:'smooth'})
    }

    const handleSubmit=()=>{
        setSubmit(true);
        let x=5;
        setInterval(()=>{
            x--;
            setSec(x);
            if(x==0){
                navigate('/find-jobs')
            }
        },1000)
    }
 return <> <div className="w-2/3 mx-auto"> 
           <LoadingOverlay className="!fixed"
          visible={submit}
          zIndex={1000}
          overlayProps={{ radius: 'sm', blur: 2 }}
          loaderProps={{ color: 'skyGlow.3', type: 'bars' }}
        />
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
               </div>
               <Divider size="sm" orientation="horizontal" mx="md" className="mt-5"/>
               <div className="text-xl font-semibold mb-5 mt-5 text-sky-200">Submit Your Application</div>
               <div className="flex flex-col gap-10">
                   <div className="flex gap-10 [&>*]:w-1/2">
                      <TextInput withAsterisk readOnly={preview} variant={preview?"unstyled":"filled"} className={`${preview?"text-sky-200 font-semibold":""}`} label="Full Name" placeholder="Full Name"/>
                      <TextInput withAsterisk readOnly={preview} variant={preview?"unstyled":"filled"} className={`${preview?"text-sky-200 font-semibold":""}`}  label="Email" placeholder="Email"/>
                   </div>

                   <div className="flex gap-10 [&>*]:w-1/2">
                      <NumberInput withAsterisk readOnly={preview} variant={preview?"unstyled":"filled"} className={`${preview?"text-sky-200 font-semibold":""}`} label="Contact Number" placeholder="Contact Number" hideControls min={0} max={9999999999} clampBehavior="strict"/>
                      <TextInput withAsterisk readOnly={preview} variant={preview?"unstyled":"filled"} className={`${preview?"text-sky-200 font-semibold":""}`} label="LinkedIn Profile Url" placeholder="Url"/>
                   </div>

                   <FileInput withAsterisk readOnly={preview} variant={preview?"unstyled":"filled"} className={`${preview?"text-sky-200 font-semibold":""}`} leftSection={<Paperclip/>} label="Attach your CV" placeholder="Your CV" leftSectionPointerEvents="none"/>
                   <Textarea readOnly={preview} variant={preview?"unstyled":"filled"} className={`${preview?"text-sky-200 font-semibold":""}`} placeholder="Cover Letter" label="Cover Letter" autosize minRows={2}/>
               </div>
               {
                // if preview is false
                !preview && <Button onClick={handlePreview} className="!border !border-sky-200 !text-sky-200 !mt-10 !mx-50 !w-1/2 " variant="light">Preview</Button>
               }
               {
                // if preview is true
                preview && <div className="flex gap-10 [&>*]:w-1/2">
                    <Button onClick={handlePreview} fullWidth  variant="outline">Edit</Button>
                    <Button onClick={handleSubmit} fullWidth  variant="dark">Submit</Button>
                </div>
               }
        </div>
        <Notification className={`!border-sky-100 !fixed top-0 left-[35%] z-[1001] transition duration-300 ease-in-out ${submit?"translate-y-0":"-translate-y-20"}`} withBorder color="teal" title="Application Submitted..." mt="md"  withCloseButton={false}>
        Redirectin to Find Jobs in {sec} Seconds.....
       </Notification>
        </>
}
export default ApplyJobComp;