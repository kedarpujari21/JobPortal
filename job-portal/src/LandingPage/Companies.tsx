import Marquee from "react-fast-marquee";
import { company } from "../Data";
const Companies=()=>{

    return(
        <div className="mt-20 font-semibold">
             <div className="text-3xl text-sky-200 text-center">
                Trusted By <span className="text-indigo-300">500+</span> Companies
             </div>

             <Marquee className="mt-10" pauseOnHover={true}>
                {
                     company.map((company,index)=><div key={index} className="mx-8 px-2 py-1 hover:bg-sky-500 rounded-lg cursor-pointer">
                        <img className="h-14" src={`/companies/${company}.png`} alt={company}/>
                     </div>)
                }
             </Marquee>
        </div>
    )
}
export default Companies;