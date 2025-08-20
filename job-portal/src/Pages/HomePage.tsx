
import Companies from "../LandingPage/Companies";
import DreamJob from "../LandingPage/DreamJob";
import Functioning from "../LandingPage/Functioning";
import JobCategory from "../LandingPage/JobCategory";
import Subscribe from "../LandingPage/Subscribe";
import Testimonials from "../LandingPage/Testimonials";

const HomePage=()=>{

    return(
        <div className="min-h-[100vh] bg-indigo-950 font-['poppins']"> 
           <DreamJob/>
           <Companies/>
           <JobCategory/>
           <Functioning/>
           <Testimonials/>
           <Subscribe/>
        </div>
        
    )
}

export default HomePage;