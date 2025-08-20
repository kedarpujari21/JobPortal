const Functioning = ()=>{

    return(
      
  <div className="mt-10 font-semibold pb-10">
    <div className="text-3xl text-sky-200 text-center mb-5">
      How It&nbsp;<span className="text-indigo-300">Functions</span>
    </div>

    <div className="flex justify-between items-start px-10">
      {/* Left Side Image */}
      <div>
       <img className="w-[30rem]" src="/functioning/functioning.png" alt="Functioning"/>
      </div>

       {/* Right Side: Image + Text below */}
        <div className="flex flex-col items-center mx-50 mt-6">
            <img className="h-13 w-13 bg-indigo-200 rounded-full mt-5" src="/functioning/Build Your Resume.png" alt="Build Your Resume"/>
            <div className="mt-4 text-xl text-indigo-200 text-center">Create a professional, job-winning resume effortlessly. </div>

            <img className="h-13 w-13 bg-indigo-200 rounded-full mt-5" src="/functioning/Apply For Job.png" alt="Build Your Resume"/>
            <div className="mt-4 text-xl text-indigo-200 text-center">Track your applications and land your dream job faster</div>

            <img className="h-13 w-13 bg-indigo-200 rounded-full mt-5" src="/functioning/Get Hire.png" alt="Build Your Resume"/>
            <div className="mt-4 text-xl text-indigo-200 text-center">Apply with ease and get noticed by top employers.<br/>  
                Your dream job is just a few clicks away.</div>
         </div>
    </div>
 </div>
)
}
export default Functioning;