import { Avatar, Rating } from "@mantine/core";
import { testimonials } from "../Data";

const Testimonials=()=>{
return <div className="mt-10 font-semibold pb-10">
             <div className="text-3xl text-sky-200 text-center mb-5">
                <span className="text-indigo-300">Words</span>&nbsp;That Matter 
             </div>
             <div className="flex justify-evenly">
              {
                testimonials.map((testimonial,index)=> 
                <div key={index} className="flex flex-col mt-3 gap-3 w-[23%] border border-sky-300 rounded-xl p-3 mx-3">
                <div className="flex gap-2 items-center">
                    <Avatar className="!h=12 !w-12" src="avatar.png" alt=""/>
                    <div>
                        <div className="text-lg text-indigo-300 font-semibold">{testimonial.name}</div>
                        <Rating value={testimonial.rating} fractions={2} readOnly />
                    </div>
                </div>
                <div className="text-xs text-indigo-300">
                    {testimonial.testimonial} {/*testimonial means description in array u know */}
                </div>
             </div>)
              }
             </div>
             
       </div>
}
export default Testimonials;