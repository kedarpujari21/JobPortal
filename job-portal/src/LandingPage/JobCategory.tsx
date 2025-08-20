import { Carousel } from "@mantine/carousel";
import { jobCategory } from "../Data";
import { ArrowLeft, ArrowRight } from "tabler-icons-react";

const JobCategory=()=>{

    return(
        <div className="mt-10 font-semibold pb-10">
             <div className="text-3xl text-sky-200 text-center mb-5">
                Browse By <span className="text-indigo-300">Job Category</span> 
             </div>

              <Carousel
                 slideSize="22%"
                 slideGap="md"
                 nextControlIcon={<ArrowRight size={30} className="hover: cursor-pointer hover:shadow-[0_0_5px_4px_black] !shadow-indigo-300 transition duration-300 ease-in-out"/>}
                 previousControlIcon={<ArrowLeft size={30}  className="hover: cursor-pointer hover:shadow-[0_0_5px_4px_black] !shadow-indigo-300 transition duration-300 ease-in-out"/>}
              >
             {/* ...slides */}
             {
                jobCategory.map((category,index)=>
                    <Carousel.Slide key={index}>
             <div className="flex flex-col items-center w-64 mt-3 gap-2 border border-sky-200 rounded-xl p-3 hover:cursor-pointer hover:shadow-[0_0_5px_4px_black] !shadow-indigo-300 transition duration-300 ease-in-out">
                <div className="p-2 bg-indigo-300 rounded-full">
                    {/*Image*/}
                    <img className="h-15 w-15" src={`/category/${category.name}.png`} alt={category.name}/>
                </div>

                <div className="text-indigo-300 font-semibold text-xl mt-2">
                    {/*Name*/}
                    {category.name}
                </div>

                <div className="text-sm text-indigo-300 text-center mt-2">
                    {/*Description*/}
                    {category.description}
                </div>

                <div className="text-sky-400 text-lg mt-2">
                    {/*How Much Jobs Posted*/}
                    {category.jobsPosted}
                </div>
             </div>
                    </Carousel.Slide>
                )
            }
            </Carousel>
        </div>
    )
}
export default JobCategory;