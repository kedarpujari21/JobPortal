import { Button, TextInput } from "@mantine/core";

const Subscribe=()=>{
return <div className="mt-10 font-semibold pb-10 flex items-center gap-6 mx-7 justify-evenly">
             <div className="text-3xl text-sky-200 text-center mb-5">
                <span className="text-indigo-300 text-center">Stay</span> Informed Always 
             </div>

             <div className="flex gap-3 items-center">
                <TextInput
                className="bg-indigo-200 p-2 w-170 rounded-xl"
                variant="unstyled"
                placeholder="Your@gmail.com"
                />
                <Button className="!rounded-xl" color="skyGlow.6" variant="filled">Subscribe</Button>
             </div>
      </div>
}
export default Subscribe;